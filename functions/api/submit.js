export async function onRequestPost(context) {
  try {
    // 1. Get the form data from your frontend
    const formData = await context.request.formData();
    const data = Object.fromEntries(formData.entries());

    // 2. Your Backend Secret Key
    const SECRET_KEY = "c5ca0130-819d-4f22-b234-ce4515e7380e";

    // 3. The Secure Fetch (with Firewall Bypass)
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        // CRITICAL: Identify as a legitimate requester to avoid Error 1106
        "User-Agent": "Mozilla/5.0 (Cloudflare Pages Function)",
      },
      body: JSON.stringify({
        ...data,
        access_key: SECRET_KEY,
      }),
    });

    // 4. Safety Check: Read as text first to avoid the 'Unexpected token' crash
    const responseText = await response.text();
    
    try {
      const result = JSON.parse(responseText);
      if (response.ok && result.success) {
        return new Response("Success! Your message was sent.", { status: 200 });
      } else {
        return new Response(`Web3Forms Error: ${result.message || responseText}`, { status: 400 });
      }
    } catch (jsonError) {
      // If we are still getting Error 1106, it will show up here as text
      return new Response(`Firewall Blocked Request: ${responseText}`, { status: 403 });
    }

  } catch (err) {
    return new Response("Critical Worker Error: " + err.message, { status: 500 });
  }
}
