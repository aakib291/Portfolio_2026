exports.handler = async function(event, context) {
  // We use process.env to keep keys secret. You will add these in the Netlify Dashboard.
  const JSONBIN_ID = process.env.JSONBIN_ID;
  const JSONBIN_KEY = process.env.JSONBIN_KEY;
  
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "OK" };
  }

  if (!JSONBIN_ID || !JSONBIN_KEY) {
    return { 
      statusCode: 500, 
      headers, 
      body: JSON.stringify({ error: "Missing JSONBin Credentials in Netlify Environment Variables" }) 
    };
  }

  const url = `https://api.jsonbin.io/v3/b/${JSONBIN_ID}`;

  try {
    if (event.httpMethod === 'GET') {
      const response = await fetch(`${url}/latest`, {
        headers: { 'X-Master-Key': JSONBIN_KEY }
      });
      const data = await response.json();
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(data.record || {})
      };
    }

    if (event.httpMethod === 'POST') {
      const bodyData = event.body; // already a JSON string from frontend
      
      const response = await fetch(url, {
        method: 'PUT', // JSONBin uses PUT to update an existing bin
        headers: {
          'Content-Type': 'application/json',
          'X-Master-Key': JSONBIN_KEY
        },
        body: bodyData
      });
      const data = await response.json();
      
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ message: "Updated successfully", data })
      };
    }

    return { statusCode: 405, headers, body: "Method Not Allowed" };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message })
    };
  }
};
