const fs = require('fs');
const path = require('path');
const { Marked } = require('marked');
const { markedHighlight } = require('marked-highlight');
const hljs = require('highlight.js');
const puppeteer = require('puppeteer');
const axios = require('axios');
const mime = require('mime-types');

class MarkdownToHtmlConverter {
  constructor(options = {}) {
    this.options = {
      staticMode: options.staticMode !== false, // Default to true
      embedSvg: options.embedSvg !== false, // Default to true
      embedImages: options.embedImages !== false, // Default to true - embed images as data URLs
      embedAssets: options.embedAssets || false, // New option to embed all assets as data URLs
      externalCss: options.externalCss || false, // New option to save CSS to external file
      assetsDir: options.assetsDir || 'assets',
      ...options
    };
    this.setupMarked();
  }

  setupMarked() {
    // Create a new Marked instance with syntax highlighting
    this.marked = new Marked(
      markedHighlight({
        langPrefix: 'hljs language-',
        highlight(code, lang) {
          // Skip highlighting for mermaid diagrams
          if (lang === 'mermaid') {
            return code;
          }
          const language = hljs.getLanguage(lang) ? lang : 'plaintext';
          return hljs.highlight(code, { language }).value;
        }
      })
    );

    // Configure marked options
    this.marked.setOptions({
      breaks: true,
      gfm: true,
      headerIds: true,
      mangle: false,
      sanitize: false,
      smartLists: true,
      smartypants: true
    });
  }

  processMermaidCodeBlocks(html) {
    // Find code blocks with mermaid language and convert them to mermaid divs
    const mermaidCodeRegex = /<pre><code class="hljs language-mermaid">([\s\S]*?)<\/code><\/pre>/g;
    
    return html.replace(mermaidCodeRegex, (match, code) => {
      const id = 'mermaid-' + Math.random().toString(36).substr(2, 9);
      return `<div class="mermaid" id="${id}">${code}</div>`;
    });
  }

  async convertMarkdownToHtml(markdownContent, options = {}) {
    try {
      // Convert markdown to HTML
      let html = this.marked.parse(markdownContent);

      // Process mermaid diagrams - convert code blocks with mermaid language to mermaid divs
      html = this.processMermaidCodeBlocks(html);

      // Process mermaid diagrams based on mode
      if (this.options.staticMode) {
        html = await this.processMermaidDiagramsStatic(html, options);
      } else {
        html = this.processMermaidDiagrams(html);
      }

      // Wrap in HTML document structure if requested
      if (options.wrapInDocument !== false) {
        html = this.wrapInHtmlDocument(html, options);
      }

      return html;
    } catch (error) {
      throw new Error(`Conversion failed: ${error.message}`);
    }
  }

  processMermaidDiagrams(html) {
    // Find all mermaid diagrams and prepare them for client-side rendering
    const mermaidRegex = /<div class="mermaid" id="([^"]+)">([\s\S]*?)<\/div>/g;
    let match;

    while ((match = mermaidRegex.exec(html)) !== null) {
      const id = match[1];
      const code = match[2].trim();
      
      // Replace with a div that will be rendered by mermaid.js on the client
      html = html.replace(
        `<div class="mermaid" id="${id}">${code}</div>`,
        `<div class="mermaid" data-diagram-id="${id}">${code}</div>`
      );
    }

    return html;
  }

  async processMermaidDiagramsStatic(html, options = {}) {
    // Find all mermaid diagrams
    const mermaidRegex = /<div class="mermaid" id="([^"]+)">([\s\S]*?)<\/div>/g;
    let match;
    const diagrams = [];

    while ((match = mermaidRegex.exec(html)) !== null) {
      const id = match[1];
      const code = match[2].trim();
      const originalDiv = match[0]; // Store the original div HTML
      diagrams.push({ id, code, originalDiv });
    }

    // Render each mermaid diagram to SVG
    for (const diagram of diagrams) {
      try {
        // Decode HTML entities in the code for mermaid processing
        const decodedCode = diagram.code
          .replace(/&gt;/g, '>')
          .replace(/&lt;/g, '<')
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'");
        
        const svg = await this.renderMermaidToSvg(decodedCode, diagram.id);

        if (this.options.embedSvg) {
          // Embed SVG directly in HTML
          html = html.replace(diagram.originalDiv, `<div class="mermaid-diagram">${svg}</div>`);
        } else {
          // Save SVG to assets directory and reference it
          const svgPath = await this.saveSvgToAssets(svg, diagram.id, options);

          // Extract max-width from SVG to apply to img tag
          const styleMatch = svg.match(/style="([^"]*)"/);
          const maxWidthMatch = styleMatch ? styleMatch[1].match(/max-width:\s*([^;]+)/) : null;
          const imgStyle = maxWidthMatch ? ` style="max-width: ${maxWidthMatch[1]};"` : '';

          html = html.replace(diagram.originalDiv, `<div class="mermaid-diagram"><img src="${svgPath}" alt="Mermaid Diagram"${imgStyle} /></div>`);
        }
      } catch (error) {
        console.warn(`Failed to render mermaid diagram ${diagram.id}:`, error.message);
        // Replace with error message
        html = html.replace(diagram.originalDiv, `<div class="mermaid-error">Error rendering diagram: ${error.message}</div>`);
      }
    }

    // Process external images and documents
    if (this.options.embedImages || this.options.embedAssets || (!this.options.embedSvg && this.options.assetsDir)) {
      html = await this.downloadExternalAssets(html, options);
    }

    return html;
  }

  async renderMermaidToSvg(code, id) {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    
    // Create HTML with mermaid
    const html = `
<!DOCTYPE html>
<html>
<head>
    <script src="https://cdn.jsdelivr.net/npm/mermaid@11.12.0/dist/mermaid.min.js"></script>
</head>
<body>
    <div class="mermaid">${code}</div>
    <script>
        mermaid.initialize({
            startOnLoad: true,
            theme: 'default',
            securityLevel: 'loose',
            fontFamily: 'Arial, sans-serif'
        });
    </script>
</body>
</html>`;
    
    await page.setContent(html);
    
    // Wait for mermaid to render
    await page.waitForSelector('.mermaid svg', { timeout: 10000 });
    
    // Get the SVG content with preserved styling
    const svg = await page.evaluate(() => {
      const svgElement = document.querySelector('.mermaid svg');
      if (!svgElement) return null;

      // Ensure max-width style is set for proper scaling
      const width = svgElement.getAttribute('width');
      const existingStyle = svgElement.getAttribute('style') || '';

      if (width && !existingStyle.includes('max-width')) {
        const maxWidthStyle = `max-width: ${width};`;
        svgElement.setAttribute('style', existingStyle ? `${existingStyle} ${maxWidthStyle}` : maxWidthStyle);
      }

      return svgElement.outerHTML;
    });
    
    await browser.close();
    
    if (!svg) {
      throw new Error('Failed to render mermaid diagram');
    }
    
    return svg;
  }

  async saveSvgToAssets(svg, id, options) {
    // Ensure assets directory exists
    const assetsPath = path.resolve(options.outputDir || '.', this.options.assetsDir);
    if (!fs.existsSync(assetsPath)) {
      fs.mkdirSync(assetsPath, { recursive: true });
    }

    // Save SVG file
    const filename = `${id}.svg`;
    const filePath = path.join(assetsPath, filename);
    fs.writeFileSync(filePath, svg, 'utf8');

    // Return relative path for HTML
    return path.join(this.options.assetsDir, filename).replace(/\\/g, '/');
  }

  saveCssToAssets(css, options = {}) {
    // Ensure assets directory exists
    const assetsPath = path.resolve(options.outputDir || '.', this.options.assetsDir);
    if (!fs.existsSync(assetsPath)) {
      fs.mkdirSync(assetsPath, { recursive: true });
    }

    // Save CSS file
    const filename = 'styles.css';
    const filePath = path.join(assetsPath, filename);
    fs.writeFileSync(filePath, css, 'utf8');

    // Return relative path for HTML
    return path.join(this.options.assetsDir, filename).replace(/\\/g, '/');
  }

  async downloadExternalAssets(html, options = {}) {
    // Find all external images and links
    const imageRegex = /<img[^>]+src="([^"]+)"[^>]*>/g;
    const linkRegex = /<a[^>]+href="([^"]+)"[^>]*>/g;
    
    const externalUrls = new Set();
    let match;

    // Collect external image URLs
    while ((match = imageRegex.exec(html)) !== null) {
      const url = match[1];
      if (this.isExternalUrl(url)) {
        externalUrls.add(url);
      }
    }

    // Collect external link URLs
    while ((match = linkRegex.exec(html)) !== null) {
      const url = match[1];
      if (this.isExternalUrl(url) && this.isDownloadableFile(url)) {
        externalUrls.add(url);
      }
    }

    // Process each external asset
    for (const url of externalUrls) {
      try {
        if (this.options.embedImages || this.options.embedAssets) {
          // Embed as data URL
          const dataUrl = await this.convertToDataUrl(url);
          html = html.replace(new RegExp(url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), dataUrl);
        } else {
          // Download and reference locally
          const localPath = await this.downloadAsset(url, options);
          html = html.replace(new RegExp(url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), localPath);
        }
      } catch (error) {
        console.warn(`Failed to process ${url}:`, error.message);
      }
    }

    return html;
  }

  isExternalUrl(url) {
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }

  isDownloadableFile(url) {
    try {
      const parsed = new URL(url);
      const pathname = parsed.pathname.toLowerCase();
      const downloadableExtensions = ['.pdf', '.doc', '.docx', '.txt', '.md', '.zip', '.tar', '.gz'];
      return downloadableExtensions.some(ext => pathname.endsWith(ext));
    } catch {
      return false;
    }
  }

  async convertToDataUrl(url) {
    try {
      const response = await axios.get(url, {
        responseType: 'arraybuffer',
        timeout: 30000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; MarkdownToHtmlConverter/1.0)'
        }
      });

      // Get content type
      const contentType = response.headers['content-type'] || 'application/octet-stream';
      
      // Convert to base64
      const base64 = Buffer.from(response.data).toString('base64');
      
      // Return data URL
      return `data:${contentType};base64,${base64}`;
    } catch (error) {
      throw new Error(`Failed to convert ${url} to data URL: ${error.message}`);
    }
  }

  async downloadAsset(url, options = {}) {
    const assetsPath = path.resolve(options.outputDir || '.', this.options.assetsDir);
    if (!fs.existsSync(assetsPath)) {
      fs.mkdirSync(assetsPath, { recursive: true });
    }

    try {
      const response = await axios.get(url, {
        responseType: 'arraybuffer',
        timeout: 30000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; MarkdownToHtmlConverter/1.0)'
        }
      });

      // Determine file extension from content type or URL
      let extension = path.extname(new URL(url).pathname);
      if (!extension) {
        const contentType = response.headers['content-type'];
        extension = mime.extension(contentType) || '.bin';
        if (extension && !extension.startsWith('.')) {
          extension = '.' + extension;
        }
      }

      // Generate filename
      const urlHash = Buffer.from(url).toString('base64').replace(/[^a-zA-Z0-9]/g, '').substring(0, 8);
      const filename = `asset-${urlHash}${extension}`;
      const filePath = path.join(assetsPath, filename);

      // Save file
      fs.writeFileSync(filePath, response.data);

      // Return relative path for HTML
      return path.join(this.options.assetsDir, filename).replace(/\\/g, '/');
    } catch (error) {
      throw new Error(`Failed to download ${url}: ${error.message}`);
    }
  }

  wrapInHtmlDocument(content, options = {}) {
    const title = options.title || 'Converted Markdown';
    const css = options.css || this.getDefaultCSS();

    let scripts = '';
    if (!this.options.staticMode) {
      scripts = `
    <script src="https://cdn.jsdelivr.net/npm/mermaid@11.12.0/dist/mermaid.min.js"></script>
    <script>
        mermaid.initialize({
            startOnLoad: true,
            theme: 'default',
            securityLevel: 'loose',
            fontFamily: 'Arial, sans-serif'
        });
    </script>`;
    }

    // Handle CSS based on externalCss option
    let styleSection = '';
    if (this.options.externalCss) {
      // Save CSS to external file
      const cssPath = this.saveCssToAssets(css, options);
      styleSection = `
    <link rel="stylesheet" href="${cssPath}">`;
    } else {
      // Embed CSS inline
      styleSection = `
    <style>
        ${css}
    </style>`;
    }

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>${styleSection}${scripts}
</head>
<body>
    <div class="container">
        ${content}
    </div>
</body>
</html>`;
  }

  getDefaultCSS() {
    try {
      const cssPath = path.join(__dirname, 'default_styles.css');
      return fs.readFileSync(cssPath, 'utf8');
    } catch (error) {
      console.warn('Could not read default_styles.css, using fallback CSS');
      return `
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            background-color: #fff;
        }
        
        .container {
            background: white;
            padding: 2rem;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        h1, h2, h3, h4, h5, h6 {
            color: #2c3e50;
            margin-top: 2rem;
            margin-bottom: 1rem;
        }
        
        h1 { border-bottom: 2px solid #3498db; padding-bottom: 0.5rem; }
        h2 { border-bottom: 1px solid #bdc3c7; padding-bottom: 0.3rem; }
        
        p {
            margin-bottom: 1rem;
        }
        
        code {
            background-color: #f8f9fa;
            padding: 0.2rem 0.4rem;
            border-radius: 3px;
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
            font-size: 0.9em;
        }
        
        pre {
            background-color: #f8f9fa;
            padding: 1rem;
            border-radius: 5px;
            overflow-x: auto;
            border-left: 4px solid #3498db;
        }
        
        pre code {
            background: none;
            padding: 0;
        }
        
        /* Highlight.js GitHub theme */
        .hljs {
            display: block;
            overflow-x: auto;
            padding: 0.5em;
            color: #24292e;
            background: #f6f8fa;
        }
        
        .hljs-comment,
        .hljs-quote {
            color: #6a737d;
            font-style: italic;
        }
        
        .hljs-keyword,
        .hljs-selector-tag,
        .hljs-subst {
            color: #d73a49;
            font-weight: bold;
        }
        
        .hljs-number,
        .hljs-literal,
        .hljs-variable,
        .hljs-template-variable,
        .hljs-tag .hljs-attr {
            color: #005cc5;
        }
        
        .hljs-string,
        .hljs-doctag {
            color: #032f62;
        }
        
        .hljs-title,
        .hljs-section,
        .hljs-selector-id {
            color: #6f42c1;
            font-weight: bold;
        }
        
        .hljs-subst {
            font-weight: normal;
        }
        
        .hljs-type,
        .hljs-class .hljs-title {
            color: #d73a49;
            font-weight: bold;
        }
        
        .hljs-tag,
        .hljs-name,
        .hljs-attribute {
            color: #22863a;
            font-weight: normal;
        }
        
        .hljs-regexp,
        .hljs-link {
            color: #032f62;
        }
        
        .hljs-symbol,
        .hljs-bullet {
            color: #e36209;
        }
        
        .hljs-built_in,
        .hljs-builtin-name {
            color: #005cc5;
        }
        
        .hljs-meta {
            color: #6a737d;
        }
        
        .hljs-deletion {
            background: #ffeef0;
        }
        
        .hljs-addition {
            background: #f0fff4;
        }
        
        .hljs-emphasis {
            font-style: italic;
        }
        
        .hljs-strong {
            font-weight: bold;
        }
        
        blockquote {
            border-left: 4px solid #3498db;
            margin: 1rem 0;
            padding-left: 1rem;
            color: #666;
            font-style: italic;
        }
        
        table {
            border-collapse: collapse;
            width: 100%;
            margin: 1rem 0;
        }
        
        th, td {
            border: 1px solid #ddd;
            padding: 0.75rem;
            text-align: left;
        }
        
        th {
            background-color: #f8f9fa;
            font-weight: bold;
            text-align: center;
        }
        
        tr:nth-child(even) {
            background-color: #f8f9fa;
        }
        
        ul, ol {
            margin-bottom: 1rem;
            padding-left: 2rem;
        }
        
        li {
            margin-bottom: 0.5rem;
        }
        
        a {
            color: #3498db;
            text-decoration: none;
        }
        
        a:hover {
            text-decoration: underline;
        }
        
        .mermaid {
            text-align: center;
            margin: 2rem 0;
        }
        
        .mermaid-diagram {
            text-align: center;
            margin: 2rem 0;
        }
        
        .mermaid-diagram img {
            max-width: 100%;
            height: auto;
            border-radius: 5px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        
        .mermaid-error {
            background-color: #f8d7da;
            color: #721c24;
            padding: 1rem;
            border-radius: 5px;
            border: 1px solid #f5c6cb;
            margin: 1rem 0;
        }
        
        img {
            max-width: 100%;
            height: auto;
            border-radius: 5px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        
        hr {
            border: none;
            height: 2px;
            background: linear-gradient(to right, transparent, #3498db, transparent);
            margin: 2rem 0;
        }
      `;
    }
  }

  async convertFile(inputPath, outputPath, options = {}) {
    try {
      const markdownContent = fs.readFileSync(inputPath, 'utf8');
      
      // Add output directory to options for asset saving
      const outputDir = path.dirname(outputPath);
      const html = await this.convertMarkdownToHtml(markdownContent, {
        ...options,
        outputDir
      });
      
      fs.writeFileSync(outputPath, html, 'utf8');
      console.log(`Successfully converted ${inputPath} to ${outputPath}`);
    } catch (error) {
      throw new Error(`File conversion failed: ${error.message}`);
    }
  }
}

module.exports = MarkdownToHtmlConverter;
