# AWS TP Frontend - Avatar Upload (TP2)

This repository contains the frontend application for TP2, supporting image uploads.

## Setup Instructions

1.  Copy the `config.sample.js` file to `config.js`:
    ```bash
    cp config.sample.js config.js
    ```
2.  Open the newly created `config.js` file.
3.  Change the `API_BASE_URL` to point to your backend API's public URL (e.g., your EC2 instance's public IP address).
    ```javascript
    const CONFIG = {
      API_BASE_URL: "http://YOUR_EC2_PUBLIC_IP:80",
    };
    ```
4.  Open `index.html` directly in your web browser. or run `python3 -m http.server 8080` for a lightweight web server.
