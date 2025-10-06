# Binary File Embedding Test

This document demonstrates different ways to embed binary files in HTML.

## External Images

Here are some external images that can be embedded:

![Placeholder Image](https://via.placeholder.com/300x200/ff6b6b/ffffff?text=Red+Image)
![Another Placeholder](https://via.placeholder.com/300x200/4ecdc4/ffffff?text=Teal+Image)
![Wikipedia Image](https://upload.wikimedia.org/wikipedia/commons/e/ed/Evolution_36_mail.png)

## Different Embedding Methods

### 1. Data URLs (Base64)
When using `--embed-images` or `--embed-all`, images are converted to data URLs:

```html
<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==" alt="Embedded image">
```

### 2. Local References
By default, images are downloaded and referenced locally:

```html
<img src="assets/asset-aHR0cHM6.png" alt="Local image">
```

### 3. SVG Embedding
Mermaid diagrams are embedded as SVG by default:

```mermaid
graph TD
    A[External Image] --> B{Embed Method?}
    B -->|Data URL| C[Base64 Encoded]
    B -->|Local File| D[Downloaded Asset]
    C --> E[Single HTML File]
    D --> F[HTML + Assets Folder]
```

## Binary File Types Supported

- **Images**: PNG, JPEG, GIF, WebP, SVG
- **Documents**: PDF, DOC, DOCX, TXT, MD
- **Archives**: ZIP, TAR, GZ
- **Other**: Any binary file can be embedded as data URL

## Usage Examples

```bash
# Embed images as data URLs
node cli.js test_embedding.md --embed-images

# Embed all assets as data URLs
node cli.js test_embedding.md --embed-all

# Download assets to local folder (default)
node cli.js test_embedding.md --assets downloads
```

## Benefits of Each Method

### Data URLs (Embedded)
- ✅ Single HTML file
- ✅ No external dependencies
- ✅ Works offline
- ❌ Larger file size
- ❌ Not cached by browser

### Local References
- ✅ Smaller HTML file
- ✅ Browser caching
- ✅ Better performance
- ❌ Multiple files to manage
- ❌ Requires assets folder

Choose the method that best fits your use case!
