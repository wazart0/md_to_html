# Markdown to HTML Converter

A powerful markdown to HTML converter using **marked.js v16.3.0** and **mermaid.js v11.12.0**.

## Features

- ✅ **Full Markdown Support**: GitHub Flavored Markdown (GFM) with all standard features
- ✅ **Mermaid Diagrams**: Render flowcharts, sequence diagrams, class diagrams, and more
- ✅ **Beautiful Styling**: Modern, responsive CSS with clean typography
- ✅ **Code Highlighting**: Syntax highlighting for code blocks
- ✅ **CLI Interface**: Easy command-line usage
- ✅ **API Support**: Use as a library in your Node.js projects
- ✅ **Static HTML Generation**: Generate completely static HTML without JavaScript dependencies
- ✅ **SVG Options**: Embed SVG directly or save to assets directory

## Installation

```bash
npm install
```

## Usage

### Command Line Interface

```bash
# Convert a markdown file to HTML (static HTML with embedded SVG by default)
node cli.js input.md output.html

# Generate HTML with client-side mermaid rendering
node cli.js input.md output.html --dynamic

# Generate static HTML with SVG files saved to assets directory
node cli.js input.md output.html --assets diagrams

# Convert with custom title
node cli.js input.md output.html --title "My Document"

# Convert without HTML document wrapper
node cli.js input.md output.html --no-wrap

# Convert with custom CSS
node cli.js input.md output.html --css custom.css
```

### API Usage

```javascript
const MarkdownToHtmlConverter = require('./index.js');

// Default mode (static HTML with embedded SVG)
const converter = new MarkdownToHtmlConverter();
const html = await converter.convertMarkdownToHtml(markdownContent);

// Dynamic mode with client-side mermaid rendering
const dynamicConverter = new MarkdownToHtmlConverter({
  staticMode: false
});
const dynamicHtml = await dynamicConverter.convertMarkdownToHtml(markdownContent);

// Static mode with SVG files saved to assets directory
const assetsConverter = new MarkdownToHtmlConverter({
  embedSvg: false,
  assetsDir: 'diagrams'
});
const assetsHtml = await assetsConverter.convertMarkdownToHtml(markdownContent);
```

## Static HTML Generation (Default)

The converter generates static HTML by default, supporting two modes for mermaid diagrams:

### 1. Embedded SVG Mode (Default)
- Mermaid diagrams are rendered server-side using Puppeteer
- SVG content is embedded directly in the HTML
- No external dependencies or JavaScript required
- Perfect for offline viewing or static site generation

```bash
node cli.js input.md output.html
```

### 2. Assets Directory Mode
- Mermaid diagrams are rendered server-side using Puppeteer
- SVG files are saved to a specified directory
- HTML references SVG files via `<img>` tags
- Useful for CDN hosting or when you want to reuse SVG files

```bash
node cli.js input.md output.html --assets diagrams
```

### 3. Dynamic Mode (Optional)
- Mermaid diagrams render client-side using JavaScript
- Requires mermaid.js library to be loaded
- Use `--dynamic` flag for client-side rendering

```bash
node cli.js input.md output.html --dynamic
```

## Supported Markdown Features

- Headers (H1-H6)
- Bold and italic text
- Code blocks and inline code
- Lists (ordered and unordered)
- Tables
- Blockquotes
- Links and images
- Horizontal rules
- GitHub Flavored Markdown extensions

## Supported Mermaid Diagrams

- Flowcharts
- Sequence diagrams
- Class diagrams
- Gantt charts
- State diagrams
- And more!

## Example

See `example.md` for a comprehensive demonstration of all features.

## Testing

Run the test suite:

```bash
npm test
```

## License

MIT
