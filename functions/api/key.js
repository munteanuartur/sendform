export async function onRequestGet(context) {
  // Your secret key stays here in the backend code
  const SECRET_KEY = "c5ca0130-819d-4f22-b234-ce4515e7380e";
  
  return new Response(JSON.stringify({ key: SECRET_KEY }), {
    headers: { 
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*" 
    }
  });
}
