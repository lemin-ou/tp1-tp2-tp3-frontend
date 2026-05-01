# AWS TP Frontend - Serverless API (TP3)

This repository contains the frontend application for TP3, configured to talk to your Serverless backend.

## Setup Instructions

1.  Open the `app.js` file.
2.  Locate the `API_BASE_URL` variable at the very top of the file.
3.  Change it to point to your new API Gateway Invoke URL (do not include the trailing slash or resource paths like `/register`).
    ```javascript
    const API_BASE_URL = 'https://YOUR_API_ID.execute-api.REGION.amazonaws.com/dev';
    ```
4.  Open `index.html` directly in your web browser. No server is required.
