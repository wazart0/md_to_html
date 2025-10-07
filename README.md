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
- ✅ **Binary File Embedding**: Embed images and documents as data URLs or download locally
- ✅ **Asset Management**: Automatic downloading and management of external resources

## Installation

```bash
npm install
```

## Building Standalone Executables

Build self-contained executables for Linux and Windows using Docker:

```bash
./build.sh
# or
npm run build
```

This will create:
- **Linux binary**: `dist/md-to-html-linux-x64` (pkg binary)
- **Linux AppImage**: `dist/md-to-html-x86_64.AppImage` (works on any Linux distro including NixOS)
- **Windows executable**: `dist/md-to-html-win-x64.exe`

### AppImage Benefits
- ✅ Works on **any** Linux distribution (Ubuntu, Fedora, NixOS, etc.)
- ✅ No installation required - just download and run
- ✅ Self-contained with all dependencies bundled
- ✅ No root/admin privileges needed

### Usage of Built Executables

```bash
# Linux AppImage (recommended for Linux)
./dist/md-to-html-x86_64.AppImage input.md output.html

# Linux binary
./dist/md-to-html-linux-x64 input.md output.html

# Windows
dist\md-to-html-win-x64.exe input.md output.html
```

**Requirements**: Docker must be installed to build the executables. The build process runs inside a Debian container, so it works perfectly on NixOS and other distributions.

## Usage

### Command Line Interface

```bash
# Convert a markdown file to HTML (images embedded as data URLs by default)
node cli.js input.md output.html

# Generate HTML with client-side mermaid rendering
node cli.js input.md output.html --dynamic

# Generate static HTML with SVG files and CSS saved to assets directory
node cli.js input.md output.html --assets diagrams

# Convert with custom title
node cli.js input.md output.html --title "My Document"

# Convert without HTML document wrapper
node cli.js input.md output.html --no-wrap

# Convert with custom CSS
node cli.js input.md output.html --css custom.css

# Download images instead of embedding (old behavior)
node cli.js input.md output.html --no-embed-images

# Embed all assets as data URLs (images, documents, etc.)
node cli.js input.md output.html --embed-all
```

### API Usage

```javascript
const MarkdownToHtmlConverter = require('./index.js');

// Default mode (static HTML with embedded SVG and images)
const converter = new MarkdownToHtmlConverter();
const html = await converter.convertMarkdownToHtml(markdownContent);

// Dynamic mode with client-side mermaid rendering
const dynamicConverter = new MarkdownToHtmlConverter({
  staticMode: false
});
const dynamicHtml = await dynamicConverter.convertMarkdownToHtml(markdownContent);

// Static mode with SVG files and CSS saved to assets directory
const assetsConverter = new MarkdownToHtmlConverter({
  embedSvg: false,
  externalCss: true,
  assetsDir: 'assets'
});
const assetsHtml = await assetsConverter.convertMarkdownToHtml(markdownContent);

// Download images instead of embedding (old behavior)
const downloadImagesConverter = new MarkdownToHtmlConverter({
  embedImages: false,
  assetsDir: 'images'
});
const downloadImagesHtml = await downloadImagesConverter.convertMarkdownToHtml(markdownContent);

// Embed all assets as data URLs
const embedAllConverter = new MarkdownToHtmlConverter({
  embedAssets: true
});
const embedAllHtml = await embedAllConverter.convertMarkdownToHtml(markdownContent);
```

## Static HTML Generation (Default)

The converter generates static HTML by default with images embedded as data URLs, supporting multiple modes for mermaid diagrams and asset handling:

### 1. Embedded SVG + Images Mode (Default)
- Mermaid diagrams are rendered server-side using Puppeteer
- SVG content is embedded directly in the HTML
- Images are embedded as data URLs (base64)
- No external dependencies or JavaScript required
- Perfect for offline viewing or static site generation
- Creates single HTML file with everything embedded

```bash
node cli.js input.md output.html
```

### 2. Assets Directory Mode
- Mermaid diagrams are rendered server-side using Puppeteer
- SVG files are saved to a specified directory
- **CSS styles are saved to external stylesheet** (styles.css)
- **All images and binary files are downloaded** to the assets folder
- HTML references SVG files via `<img>` tags and CSS via `<link>` tag
- **Updates HTML references** to point to local files
- Creates completely self-contained HTML with all assets
- Useful for offline viewing, CDN hosting, or static site generation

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

### Asset Downloading

When using the `--assets` option, the converter automatically creates:

- **Images**: All external images (PNG, JPG, GIF, SVG, etc.)
- **Documents**: PDF, DOC, DOCX, TXT, MD files
- **Archives**: ZIP, TAR, GZ files
- **Mermaid Diagrams**: Rendered as SVG files
- **CSS Stylesheet**: styles.css with all styling (instead of embedded in HTML)

Downloaded files are saved with unique names based on URL hashes to avoid conflicts. The HTML is automatically updated to reference the local files instead of external URLs.

## Binary File Embedding

The converter supports multiple methods for handling binary files (images, documents, etc.):

### 1. Data URL Embedding (Single File) - DEFAULT

Embed images and documents directly in HTML as base64-encoded data URLs:

```bash
# Embed images as data URLs (DEFAULT BEHAVIOR)
node cli.js input.md output.html

# Embed all assets (images, documents, archives) as data URLs
node cli.js input.md output.html --embed-all
```

**Benefits:**
- ✅ Single HTML file with no external dependencies
- ✅ Works completely offline
- ✅ No additional files to manage
- ❌ Larger file size (base64 encoding adds ~33% overhead)
- ❌ Not cached by browsers

**Example HTML output:**
```html
<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==" alt="Embedded image">
```

### 2. Local File References (Optional)

Download external assets and reference them locally:

```bash
# Download assets to local directory (old behavior)
node cli.js input.md output.html --no-embed-images --assets downloads
```

**Benefits:**
- ✅ Smaller HTML file size
- ✅ Browser caching improves performance
- ✅ Better for large files
- ❌ Multiple files to manage
- ❌ Requires assets folder

**Example HTML output:**
```html
<img src="downloads/asset-aHR0cHM6.png" alt="Local image">
```

### 3. Supported File Types

The converter can handle any binary file type:

- **Images**: PNG, JPEG, GIF, WebP, SVG, BMP, TIFF
- **Documents**: PDF, DOC, DOCX, TXT, MD, RTF
- **Archives**: ZIP, TAR, GZ, RAR, 7Z
- **Other**: Any binary file can be embedded or downloaded

### 4. Choosing the Right Method

| Use Case | Recommended Method | Reason |
|----------|-------------------|---------|
| Single-file distribution | `--embed-all` | Everything in one HTML file |
| Web hosting with CDN | `--assets` | Better caching and performance |
| Offline documentation | `--embed-images` | Images embedded, documents downloaded |
| Large files | `--assets` | Avoid base64 overhead |
| Small images only | `--embed-images` | Convenience for small files |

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
