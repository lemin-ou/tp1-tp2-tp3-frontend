# AWS TP Frontend - Serverless API (TP3)

This repository contains the frontend application for TP3, configured to talk to your Serverless backend.

## Setup Instructions

1.  Copy the `config.sample.js` file to `config.js`:
    ```bash
    cp config.sample.js config.js
    ```
2.  Open the newly created `config.js` file.
3.  Change the `API_BASE_URL` to point to your new API Gateway Invoke URL (do not include the trailing slash or resource paths like `/register`).
    ```javascript
    const CONFIG = {
      API_BASE_URL: "https://YOUR_API_ID.execute-api.REGION.amazonaws.com/dev",
    };
    ```
4.  Open `index.html` directly in your web browser. or run `python3 -m http.server 8080` for a lightweight web server.
