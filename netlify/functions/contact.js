exports.handler = async function(event, context) {
  const JSONBIN_ID = process.env.JSONBIN_ID;
  const JSONBIN_KEY = process.env.JSONBIN_KEY;
  
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "OK" };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers, body: "Method Not Allowed" };
  }

  if (!JSONBIN_ID || !JSONBIN_KEY) {
    return { 
      statusCode: 500, 
      headers, 
      body: JSON.stringify({ error: "Missing JSONBin credentials on server" }) 
    };
  }

  try {
    const { name, email, subject, message } = JSON.parse(event.body);

    if (!name || !email || !message) {
      return { 
        statusCode: 400, 
        headers, 
        body: JSON.stringify({ error: "Name, email, and message are required fields" }) 
      };
    }

    const binUrl = `https://api.jsonbin.io/v3/b/${JSONBIN_ID}`;

    // 1. Get latest record
    const getRes = await fetch(`${binUrl}/latest`, {
      headers: { 'X-Master-Key': JSONBIN_KEY }
    });
    const currentData = await getRes.json();
    const record = currentData.record || {};

    // Initialize messages array if not present
    if (!record.messages) {
      record.messages = [];
    }

    // Generate unique ID and timestamp
    const newMessage = {
      id: 'msg-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
      name: name.trim(),
      email: email.trim(),
      subject: (subject || '').trim(),
      message: message.trim(),
      created_at: new Date().toISOString()
    };

    // Append to messages (put new messages at the top)
    record.messages.unshift(newMessage);

    // 2. Save back to JSONBin
    const saveRes = await fetch(binUrl, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'X-Master-Key': JSONBIN_KEY
      },
      body: JSON.stringify(record)
    });

    if (!saveRes.ok) {
      throw new Error("Failed to save message to database");
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ success: true, message: "Message sent successfully!" })
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message })
    };
  }
};
