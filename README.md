# AWS TP Frontend - Avatar Upload (TP2)

This repository contains the frontend application for TP2, supporting image uploads.

## Setup Instructions

1.  Open the `app.js` file.
2.  Locate the `API_BASE_URL` variable at the very top of the file.
3.  Change it to point to your backend API's public URL (e.g., your EC2 instance's public IP address).
    ```javascript
    const API_BASE_URL = 'http://YOUR_EC2_PUBLIC_IP:80';
    ```
4.  Open `index.html` directly in your web browser. No server is required.
