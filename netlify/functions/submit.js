exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }
  try {
    const payload = JSON.parse(event.body || '{}');
    const endpoint = 'https://script.google.com/macros/s/AKfycbwlJJx_KRi0kraq_z82dQSYLqh0jRZiNEZeumzN3Okue8MPe-5793QuSDE0sYj5Dfp9/exec';
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      redirect: 'follow'
    });
    const text = await response.text();
    if (!response.ok) {
      return { statusCode: 502, body: JSON.stringify({ error: 'Google Apps Script returned an error', detail: text.slice(0, 500) }) };
    }
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: text
    };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
  }
};
