const MarkdownToHtmlConverter = require('./index.js');

async function testConverter() {
  console.log('🧪 Testing Markdown to HTML Converter...\n');
  
  const converter = new MarkdownToHtmlConverter();
  
  // Test basic markdown conversion
  const basicMarkdown = `
# Test Document

This is a **test** document with *italic* text and \`inline code\`.

## Code Block
\`\`\`javascript
console.log('Hello, World!');
\`\`\`

## Mermaid Diagram
\`\`\`mermaid
graph TD
    A[Start] --> B[End]
\`\`\`
  `;
  
  try {
    console.log('✅ Converting basic markdown...');
    const html = await converter.convertMarkdownToHtml(basicMarkdown);
    console.log('✅ Basic conversion successful!');
    
    // Test file conversion
    console.log('\n✅ Converting example.md file...');
    await converter.convertFile('./example.md', './example.html', {
      title: 'Markdown Converter Demo'
    });
    console.log('✅ File conversion successful!');
    
    console.log('\n🎉 All tests passed!');
    console.log('\n📁 Generated files:');
    console.log('   - example.html (converted from example.md)');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  }
}

testConverter();
