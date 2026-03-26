export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'POST') {
      return new Response('Please send a POST request with JSON body containing "password" and "salt".', { status: 405 });
    }

    try {
      const body = await request.json();
      const password = body.password;
      const salt = body.salt;
      const pepper = body.pepper || ''; // Optional pepper
      const iterations = body.iterations || 210000;

      if (!password || !salt) {
        return new Response(JSON.stringify({ error: 'Missing password or salt' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      const enc = new TextEncoder();

      // Import the (password + pepper) as a key material for PBKDF2
      const keyMaterial = await crypto.subtle.importKey(
        'raw',
        enc.encode(password + pepper),
        { name: 'PBKDF2' },
        false,
        ['deriveBits', 'deriveKey']
      );

      // Perform the PBKDF2 derivation
      const derivedBits = await crypto.subtle.deriveBits(
        {
          name: 'PBKDF2',
          salt: enc.encode(salt),
          iterations: iterations,
          hash: 'SHA-256'
        },
        keyMaterial,
        256 // length in bits (32 bytes)
      );

      // Convert derived bits to a hex string
      const hashArray = Array.from(new Uint8Array(derivedBits));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

      return new Response(JSON.stringify({ hash: hashHex }), {
        headers: { 'Content-Type': 'application/json' }
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: 'Invalid request or processing error.', details: error.message }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }
};