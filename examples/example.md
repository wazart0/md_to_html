# Markdown to HTML Converter Demo

This is a demonstration of the markdown to HTML converter using **marked.js v16.3.0** and **mermaid.js v11.12.0**.

## Features

- ✅ Full markdown support with GitHub Flavored Markdown
- ✅ Mermaid diagram rendering
- ✅ Beautiful CSS styling
- ✅ Code syntax highlighting
- ✅ Responsive design

## Text Formatting

You can use *italic*, **bold**, and `inline code` formatting.

### Lists

#### Unordered List
- First item
- Second item
  - Nested item
  - Another nested item
- Third item

#### Ordered List
1. First step
2. Second step
3. Third step

## Code Blocks

Here's a JavaScript code example:

```javascript
function greet(name) {
    console.log(`Hello, ${name}!`);
    return `Welcome, ${name}`;
}

greet('World');
```

## Tables

| Feature | Status | Description |
|:---------|:--:|-------------:|
| Markdown | ✅ | Full GFM support |
| Mermaid | ✅ | Diagram rendering |
| CSS | ✅ | Beautiful styling |
| CLI | ✅ | Command-line interface |

## Blockquotes

> This is a blockquote example. It can contain multiple lines and will be styled appropriately.
> 
> You can also have multiple paragraphs within a blockquote.

## Mermaid Diagrams

### Flowchart

```mermaid
graph TD
    A[Start] --> B{Is it working?}
    B -->|Yes| C[Great!]
    B -->|No| D[Debug]
    D --> E[Fix issues]
    E --> B
    C --> F[End]
```

### Sequence Diagram

```mermaid
sequenceDiagram
    participant User
    participant Converter
    participant Mermaid
    
    User->>Converter: Convert markdown
    Converter->>Mermaid: Render diagrams
    Mermaid-->>Converter: Return SVG
    Converter-->>User: Return HTML
```

### Class Diagram

```mermaid
classDiagram
    class MarkdownToHtmlConverter {
        +convertMarkdownToHtml()
        +convertFile()
        +processMermaidDiagrams()
        -setupMarked()
        -setupMermaid()
    }
    
    class MarkedRenderer {
        +code()
        +heading()
        +paragraph()
    }
    
    MarkdownToHtmlConverter --> MarkedRenderer
```

### Gantt Chart

```mermaid
gantt
    title Project Timeline
    dateFormat  YYYY-MM-DD
    section Phase 1
    Setup           :done,    setup, 2024-01-01, 2024-01-03
    Development     :active,  dev, 2024-01-04, 2024-01-10
    section Phase 2
    Testing         :         test, 2024-01-11, 2024-01-15
    Deployment      :         deploy, 2024-01-16, 2024-01-18
```

## Links and Images

Here's a link to [GitHub](https://github.com) and an example of how images would be rendered:

![Example Image](https://via.placeholder.com/400x200/3498db/ffffff?text=Example+Image)

Another image:
![Another Image](https://upload.wikimedia.org/wikipedia/commons/e/ed/Evolution_36_mail.png)

## Horizontal Rule

---

## Installation and Usage

To use this converter:

1. Install dependencies: `npm install`
2. Convert a file: `node cli.js input.md output.html`
3. Or use the API directly in your code

### API Usage

```javascript
const MarkdownToHtmlConverter = require('./index.js');

const converter = new MarkdownToHtmlConverter();
const html = await converter.convertMarkdownToHtml(markdownContent);
```

## Conclusion

This converter provides a complete solution for converting markdown files to HTML with beautiful styling and mermaid diagram support. Perfect for documentation, blogs, and technical writing!
