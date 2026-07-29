// Tek Worker: HTML'i kendisi sunar, /ws/<KOD> isteklerini oyun odasına yönlendirir.
import { HTML } from './html.js';
export { OkeyRoom } from './room.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // oyun odası (WebSocket)
    if (url.pathname.startsWith('/ws/')) {
      const code = url.pathname.slice(4).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
      if (!code) return new Response('oda kodu yok', { status: 400 });
      return env.ROOM.get(env.ROOM.idFromName(code)).fetch(request);
    }

    // yeni oda kodu
    if (url.pathname === '/yeni') {
      const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let code = '';
      for (let i = 0; i < 4; i++) code += A[Math.floor(Math.random() * A.length)];
      return Response.json({ code });
    }

    // geri kalan her adres oyunu döner
    return new Response(HTML, {
      headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }
    });
  }
};
