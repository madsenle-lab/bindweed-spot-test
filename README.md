# Find the Bindweed — Accessible Web Activity

This folder contains a standalone, responsive activity designed for hosting on GitHub Pages and embedding in Canvas with an iframe.

## Files

- `index.html` — activity structure and content
- `styles.css` — responsive visual design
- `script.js` — synchronized image markers, checkboxes, feedback, and reset behavior
- `assets/bindweed-garden.jpg` — source activity photo

## Accessibility features

- Complete keyboard operation
- Large touch targets
- A non-visual text equivalent for each selectable photo region
- Synchronized photo buttons and standard checkboxes
- Visible focus indicators
- Status messages announced by screen readers
- No drag-and-drop or precision clicking
- Responsive layout and reduced-motion support
- Instructions and feedback that do not rely on color alone

## Publish with GitHub Pages

1. Create a new GitHub repository.
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. GitHub will provide a public URL ending in `/repository-name/`.

## Embed in Canvas

In the Canvas HTML editor, use:

```html
<iframe
  src="https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/"
  title="Find the bindweed activity"
  width="100%"
  height="1050"
  style="border: 0;"
  loading="lazy"
  allowfullscreen>
</iframe>
```

Adjust the height if needed after previewing the Canvas page.
