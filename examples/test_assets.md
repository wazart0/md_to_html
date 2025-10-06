# Asset Download Test

This document contains external images and links to test the asset downloading functionality.

## External Images

Here's an external image from placeholder service:

![Example Image](https://via.placeholder.com/400x200/3498db/ffffff?text=External+Image)

Another image from a different service:

![GitHub Logo](https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png)

## External Links

Here are some external links to downloadable files:

- [Sample PDF](https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf)
- [Sample Text File](https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.txt)
- [GitHub Repository](https://github.com/markedjs/marked)

## Mermaid Diagram

```mermaid
graph TD
    A[External Assets] --> B[Download Images]
    A --> C[Download Documents]
    B --> D[Save to Assets Folder]
    C --> D
    D --> E[Update HTML References]
```

## Conclusion

All external images and downloadable documents should be downloaded to the assets folder when using the `--assets` option.
