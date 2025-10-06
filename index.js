const fs = require('fs');
const path = require('path');
const { marked } = require('marked');
const puppeteer = require('puppeteer');

class MarkdownToHtmlConverter {
  constructor(options = {}) {
    this.options = {
      staticMode: options.staticMode !== false, // Default to true
      embedSvg: options.embedSvg !== false, // Default to true
      assetsDir: options.assetsDir || 'assets',
      ...options
    };
    this.setupMarked();
  }

  setupMarked() {
    // Configure marked options
    marked.setOptions({
      breaks: true,
      gfm: true,
      headerIds: true,
      mangle: false,
      sanitize: false,
      smartLists: true,
      smartypants: true
    });

    // Custom renderer for code blocks to handle mermaid diagrams
    const renderer = new marked.Renderer();
    
    renderer.code = (code, language) => {
      if (language === 'mermaid' || code.lang === 'mermaid') {
        // Generate unique ID for mermaid diagram
        const id = 'mermaid-' + Math.random().toString(36).substr(2, 9);
        return `<div class="mermaid" id="${id}">${code.text}</div>`;
      }
      return `<pre><code class="language-${language || code.lang || ''}">${code.text}</code></pre>`;
    };

    marked.use({ renderer });
  }


  async convertMarkdownToHtml(markdownContent, options = {}) {
    try {
      // Convert markdown to HTML
      let html = marked.parse(markdownContent);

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
      diagrams.push({ id, code });
    }

    // Render each mermaid diagram to SVG
    for (const diagram of diagrams) {
      try {
        const svg = await this.renderMermaidToSvg(diagram.code, diagram.id);
        
        if (this.options.embedSvg) {
          // Embed SVG directly in HTML
          html = html.replace(
            `<div class="mermaid" id="${diagram.id}">${diagram.code}</div>`,
            `<div class="mermaid-diagram">${svg}</div>`
          );
        } else {
          // Save SVG to assets directory and reference it
          const svgPath = await this.saveSvgToAssets(svg, diagram.id, options);
          html = html.replace(
            `<div class="mermaid" id="${diagram.id}">${diagram.code}</div>`,
            `<div class="mermaid-diagram"><img src="${svgPath}" alt="Mermaid Diagram" /></div>`
          );
        }
      } catch (error) {
        console.warn(`Failed to render mermaid diagram ${diagram.id}:`, error.message);
        // Replace with error message
        html = html.replace(
          `<div class="mermaid" id="${diagram.id}">${diagram.code}</div>`,
          `<div class="mermaid-error">Error rendering diagram: ${error.message}</div>`
        );
      }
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
    
    // Get the SVG content
    const svg = await page.evaluate(() => {
      const svgElement = document.querySelector('.mermaid svg');
      return svgElement ? svgElement.outerHTML : null;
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
    
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
        ${css}
    </style>${scripts}
</head>
<body>
    <div class="container">
        ${content}
    </div>
</body>
</html>`;
  }

  getDefaultCSS() {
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
