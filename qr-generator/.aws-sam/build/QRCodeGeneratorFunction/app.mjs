import QRCode from "qrcode";

export const lambdaHandler = async (event, context) => {
  // Get text or use default
  const text = event.queryStringParameters?.text || "Hello Serverless!";

  try {
    // Generate QR Code
    const qrImage = await QRCode.toDataURL(text);

    return {
      statusCode: 200,
      headers: { "Content-Type": "text/html" },
      body: `
        <!DOCTYPE html>
        <html>
          <head>
            <title>QR Generator</title>
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap" rel="stylesheet">
            <style>
              body {
                margin: 0;
                height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
                font-family: 'Inter', sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: #333;
              }
              .card {
                background: rgba(255, 255, 255, 0.95);
                padding: 40px;
                border-radius: 24px;
                box-shadow: 0 20px 50px rgba(0,0,0,0.2);
                text-align: center;
                max-width: 90%;
                width: 350px;
                transition: transform 0.3s ease;
                backdrop-filter: blur(10px);
              }
              .card:hover {
                transform: translateY(-5px);
              }
              h1 {
                font-size: 24px;
                margin-bottom: 10px;
                color: #2d3748;
              }
              .content-box {
                background: #f7fafc;
                padding: 10px;
                border-radius: 8px;
                font-size: 14px;
                color: #4a5568;
                margin-bottom: 20px;
                word-break: break-all;
                border: 1px solid #e2e8f0;
              }
              img {
                width: 100%;
                max-width: 250px;
                height: auto;
                border-radius: 12px;
                border: 1px solid #edf2f7;
              }
              .btn {
                display: inline-block;
                margin-top: 25px;
                padding: 12px 24px;
                background: #764ba2;
                color: white;
                text-decoration: none;
                border-radius: 50px;
                font-weight: 600;
                font-size: 14px;
                transition: background 0.2s;
                box-shadow: 0 4px 12px rgba(118, 75, 162, 0.3);
              }
              .btn:hover {
                background: #5b3780;
                box-shadow: 0 6px 15px rgba(118, 75, 162, 0.4);
              }
            </style>
          </head>
          <body>
            <div class="card">
              <h1>QR Code Ready</h1>
              <div class="content-box">${text}</div>
              
              <img src="${qrImage}" alt="QR Code" />
              
              <br/>
              <a href="${qrImage}" download="qrcode.png" class="btn">
                Download Image
              </a>
            </div>
          </body>
        </html>
      `,
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
