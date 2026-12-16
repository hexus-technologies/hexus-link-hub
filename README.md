# Hexus Technologies — Free Corporate QR Link Hub

A lightweight, mobile-first link hub designed to sit behind one QR code.

## Hosting recommendation: GitHub Pages

GitHub Pages is free for public repositories and provides HTTPS. This project is a static site:
- no database
- no server-side code
- no paid QR platform
- no subscription required

## 1. Add your real links

Open `config.js` and replace every `REPLACE-WITH-...` value with the correct destination.

Examples:
- Website: `https://yourcompany.com`
- Email: `mailto:hello@yourcompany.com`
- Phone: `tel:+233XXXXXXXXX`
- WhatsApp: `https://wa.me/233XXXXXXXXX` (country code and number, no plus sign or spaces)

Links containing `REPLACE-WITH` are automatically hidden from the public page.

Update the company profile and portfolio links with shareable URLs. Ensure documents are set to public-view access where appropriate.

## 2. Publish with GitHub Pages

1. Create or sign in to a GitHub account.
2. Create a **public** repository named `hexus-link-hub`.
3. Upload the contents of this folder to the repository root (not the ZIP file itself).
4. Open **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Choose branch `main` and folder `/ (root)`, then save.
7. Wait for GitHub Pages to publish. Your address will look like:
   `https://YOUR-GITHUB-USERNAME.github.io/hexus-link-hub/`

The first publish can take a few minutes.

## 3. Create the permanent QR code

Only create the final QR after the page has been published and tested.

Encode the exact GitHub Pages URL, including `/hexus-link-hub/`, into the QR code. Use a static QR (not a third-party dynamic QR service). The destination page is editable, so you can change the links later without changing the QR.

Keep the QR:
- dark modules on a light background
- with a clear quiet zone around all sides
- free of decorative overlays that obstruct modules
- at high error correction if adding a centre logo
- tested on multiple phones and at its intended print size

## 4. Update links later

Edit `config.js` in GitHub:
1. Open the file.
2. Select the pencil/edit icon.
3. Change the URL or link details.
4. Commit the change.

The QR code remains the same because the published page URL does not change.

## Important notes

- GitHub Pages hosting is free for public repositories; the repository's source files are therefore public. Do not place private documents, credentials, personal data or confidential information in this project.
- The link hub itself can link to files stored elsewhere with the correct sharing permissions.
- A custom domain is optional and may have a registration cost. The GitHub Pages address works without one.
- The included palette is a working visual direction, not a declaration that the corporate palette is formally approved.
- The current links are placeholders because no verified Hexus website, social URLs, business phone number or document URLs were supplied. Replace them before launch.
