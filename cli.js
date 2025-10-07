#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const MarkdownToHtmlConverter = require('./index.js');

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log(`
Usage: node cli.js <input.md> [output.html] [options]

Options:
  --title <title>     Set HTML document title
  --no-wrap          Don't wrap in HTML document structure
  --css <file>       Use custom CSS file
  --dynamic          Generate HTML with client-side mermaid rendering (default is static)
  --assets <dir>     Save SVG files to assets directory instead of embedding
  --embed-svg         Embed SVG directly in HTML (default in static mode)
  --no-embed-images   Download images instead of embedding as data URLs (default is to embed)
  --embed-all         Embed all assets (images, documents) as data URLs

Examples:
  node cli.js input.md
  node cli.js input.md output.html
  node cli.js input.md output.html --title "My Document"
  node cli.js input.md output.html --css custom.css
  node cli.js input.md output.html --dynamic
  node cli.js input.md output.html --assets ./assets
  node cli.js input.md output.html --no-embed-images
  node cli.js input.md output.html --embed-all
    `);
    process.exit(1);
  }

  const inputFile = args[0];
  const outputFile = args[1] || inputFile.replace(/\.md$/, '.html');
  
  // Parse options
  const options = {};
  const converterOptions = {};
  
  for (let i = 2; i < args.length; i++) {
    switch (args[i]) {
      case '--title':
        options.title = args[++i];
        break;
      case '--no-wrap':
        options.wrapInDocument = false;
        break;
      case '--css':
        const cssFile = args[++i];
        try {
          options.css = fs.readFileSync(cssFile, 'utf8');
        } catch (error) {
          console.error(`Error reading CSS file: ${error.message}`);
          process.exit(1);
        }
        break;
      case '--dynamic':
        converterOptions.staticMode = false;
        break;
      case '--assets':
        converterOptions.staticMode = true;
        converterOptions.embedSvg = false;
        converterOptions.embedImages = false;
        converterOptions.assetsDir = args[++i] || 'assets';
        converterOptions.externalCss = true;
        break;
      case '--embed-svg':
        converterOptions.staticMode = true;
        converterOptions.embedSvg = true;
        break;
      case '--no-embed-images':
        converterOptions.embedImages = false;
        // Ensure we have an assets directory for downloaded images
        if (!converterOptions.assetsDir) {
          converterOptions.assetsDir = 'assets';
        }
        break;
      case '--embed-all':
        converterOptions.embedAssets = true;
        break;
    }
  }

  try {
    const converter = new MarkdownToHtmlConverter(converterOptions);
    await converter.convertFile(inputFile, outputFile, options);
    console.log(`✅ Conversion completed successfully!`);
    console.log(`📄 Input: ${inputFile}`);
    console.log(`📄 Output: ${outputFile}`);
    
    if (converterOptions.staticMode !== false) {
      if (converterOptions.embedSvg !== false) {
        console.log(`📊 Mermaid diagrams embedded as SVG`);
      } else {
        console.log(`📁 SVG files saved to: ${converterOptions.assetsDir || 'assets'}`);
      }
    } else {
      console.log(`🔄 Mermaid diagrams will render client-side`);
    }
    
    if (converterOptions.embedImages !== false) {
      console.log(`🖼️  Images embedded as data URLs`);
    } else {
      console.log(`📁 Images downloaded to: ${converterOptions.assetsDir || 'assets'}`);
    }

    if (converterOptions.externalCss) {
      console.log(`🎨 CSS saved to: ${converterOptions.assetsDir || 'assets'}/styles.css`);
    }
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
}

main().catch(console.error);
