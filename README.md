# Ayzal Olive — Website

## Folder structure

```
ayzal-olive-website/
├── index.html                  ← the main page
├── README.md
├── .vscode/
│   └── extensions.json         ← suggests the Live Server extension
└── assets/
    ├── css/
    │   └── style.css           ← all styles + colour palette (top of file)
    ├── js/
    │   └── main.js             ← cart counter, contact form, active menu link
    ├── images/
    │   ├── hero-bottle.svg     ← hero illustration
    │   └── products/           ← product images (one per product)
    ├── icons/
    │   ├── logo.svg
    │   ├── favicon.svg
    │   ├── search.svg
    │   └── cart.svg
    └── fonts/                  ← put local font files here if you stop using Google Fonts
```

## Run on localhost (VS Code)
1. File → Open Folder… → choose `ayzal-olive-website`.
2. Install the **Live Server** extension (VS Code will suggest it).
3. Right-click `index.html` → **Open with Live Server** → opens at http://127.0.0.1:5500

Without VS Code: open a terminal in this folder and run
`python -m http.server 8000`, then open http://localhost:8000

## Customising
- **Colours:** change the variables at the top of `assets/css/style.css`.
- **Product photos:** drop your photos (e.g. `extra-virgin.jpg`) into `assets/images/products/`
  and change the matching `<img src="...">` in `index.html`.
- **Logo:** replace `assets/icons/logo.svg` (and `favicon.svg`) with your own logo.
- **Your details:** replace [YOUR PRICE], [YOUR PHONE], [YOUR EMAIL], [YOUR CITY] and [YOUR AMOUNT] in `index.html`.
- **Contact form:** it only shows a thank-you message right now; connect it to a service
  like Formspree or your own backend to receive emails.
