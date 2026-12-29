# Fieldwork product-view exercise

## Host the candidate pages on Netlify

Import a supported Git repository in Netlify, or run `npx netlify-cli deploy --prod` from the project folder for a one-time deploy from your Netlify account. Netlify reads `netlify.toml` to build the candidate pages and deploy the function at `/collect`. Set the project visibility to public and share its `.netlify.app` home page with candidates. They only need a browser.

Before the session, open that link in a private window. Open DevTools → Network, filter by `collect`, and reload. Confirm the request returns HTTP 204 and has the `ProductView` JSON payload. Follow the link under “More from Fieldwork” and repeat on the second product.

The hosted build includes the storefront and keeps the facilitator guide local.

## Run locally

Run the mock storefront with Node.js.

```sh
npm start
```

Open the [Waxed Canvas Tote](http://localhost:3000/products/waxed-canvas-tote) for the candidate. The [Waxed Canvas Daypack](http://localhost:3000/products/waxed-canvas-daypack) is available under “More from Fieldwork” and lets the candidate test the same selector on a second product.

Keep the [facilitator guide](http://localhost:3000/facilitator) separate during the screen share. It contains the prompt, worked example, live selector tester, timing, and scoring rubric.

Both pages send a real same-origin `POST /collect` on load. Open DevTools → Network, filter by `collect`, and reload to capture it. The local server returns HTTP 204 and discards the request body. The exercise works without credentials, external services, or package installation.

The server listens on `127.0.0.1:3000` by default. Set `HOST` and `PORT` if you need a different bind address or port.
# candidate-assessment
