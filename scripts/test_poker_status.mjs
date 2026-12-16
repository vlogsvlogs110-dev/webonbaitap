async function check() {
  try {
    const r1 = await fetch('http://localhost:5173');
    console.log('Quiz App Dev Server (localhost:5173):', r1.status);
  } catch (e) {
    console.log('Quiz App Dev Server error:', e.message);
  }

  try {
    const r2 = await fetch('https://poker-faces.vlogsvlogs110.workers.dev');
    console.log('Poker Workers Cloudflare Status:', r2.status);
    const html = await r2.text();
    console.log('Contains lang="vi":', html.includes('lang="vi"'));
    console.log('Contains Vietnamese title:', html.includes('100% Xu Ảo'));

    // Check config API
    const r3 = await fetch('https://poker-faces.vlogsvlogs110.workers.dev/api/config');
    const cfg = await r3.json();
    console.log('Public Config Copy Tagline:', cfg.copy?.tagline);
    console.log('Public Config Copy Chips:', cfg.copy?.chips);
  } catch (e) {
    console.log('Cloudflare Workers fetch error:', e.message);
  }
}
check();
