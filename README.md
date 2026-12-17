# Campus Canteen Ordering PWA

A beginner-friendly Progressive Web Application for a college canteen.

## Features
- Food menu with prices and descriptions
- Add items to cart and remove items
- Automatic total calculation
- Cart saved in browser local storage
- Installable PWA using a web app manifest
- Offline loading using a service worker and cache
- Responsive layout for mobile and desktop

## Technologies and why they are used
- **HTML5:** Structures the menu, cart and page content.
- **CSS3:** Provides responsive design for phones, tablets and desktops.
- **JavaScript:** Handles cart operations, totals, order confirmation and network status.
- **Web App Manifest:** Defines the app name, icons, theme and standalone display mode.
- **Service Worker:** Caches the app files so the application can load offline after its first successful visit.
- **Local Storage:** Keeps the cart contents in the browser after refresh.

## Run locally
1. Extract the ZIP folder.
2. Open the folder in Visual Studio Code.
3. Start a local server (for example, the VS Code Live Server extension).
4. Open the local URL in Chrome or Edge.
5. Add food items to the cart and test the order button.
6. Turn off the internet after the first load to test cached offline access.

> Service workers require HTTPS or localhost. Opening `index.html` directly using `file://` will not enable PWA features.

## Deploy with GitHub Pages
1. Create a new public repository on GitHub, for example `campus-canteen-pwa`.
2. Upload all files and folders from this project (not just the ZIP).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select **main** and **/(root)**, then click **Save**.
6. Wait for deployment. GitHub will show the published website URL in the Pages section.

## Project limitation
This is a front-end demonstration. Orders are not sent to a real canteen server and payment is not processed. A backend and database would be needed for a production system.
