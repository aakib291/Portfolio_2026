exports.handler = async function(event, context) {
  const JSONBIN_ID = process.env.JSONBIN_ID;
  const JSONBIN_KEY = process.env.JSONBIN_KEY;
  
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, OPTIONS, DELETE"
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "OK" };
  }

  if (!JSONBIN_ID || !JSONBIN_KEY) {
    return { 
      statusCode: 500, 
      headers, 
      body: JSON.stringify({ error: "Missing JSONBin credentials on server" }) 
    };
  }

  const binUrl = `https://api.jsonbin.io/v3/b/${JSONBIN_ID}`;

  try {
    // 1. Get latest record
    const getRes = await fetch(`${binUrl}/latest`, {
      headers: { 'X-Master-Key': JSONBIN_KEY }
    });
    const currentData = await getRes.json();
    const record = currentData.record || {};
    const messages = record.messages || [];

    if (event.httpMethod === 'GET') {
      // Map JSONBin structure to match the Netlify Forms structure used in UI rendering
      const mapped = messages.map(msg => ({
        id: msg.id,
        created_at: msg.created_at,
        data: {
          name: msg.name,
          email: msg.email,
          subject: msg.subject,
          message: msg.message
        }
      }));

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(mapped)
      };
    }

    if (event.httpMethod === 'DELETE') {
      const { id } = event.queryStringParameters || {};
      if (!id) {
        return { statusCode: 400, headers, body: JSON.stringify({ error: "Missing ID parameter" }) };
      }

      // Filter out the message
      const updatedMessages = messages.filter(msg => msg.id !== id);
      record.messages = updatedMessages;

      // Save back to JSONBin
      const saveRes = await fetch(binUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Master-Key': JSONBIN_KEY
        },
        body: JSON.stringify(record)
      });

      if (!saveRes.ok) {
        throw new Error("Failed to save changes to database");
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ message: "Message deleted successfully" })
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
