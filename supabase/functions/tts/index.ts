import WebSocket from 'npm:ws@8.18.0';
import { Buffer } from 'node:buffer';

const TRUSTED_CLIENT_TOKEN = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
const CHROMIUM_VERSION = '130.0.2849.68';

const VOICES = new Set([
  'zh-CN-XiaoxiaoNeural',
  'zh-CN-XiaoyiNeural',
  'zh-CN-YunxiNeural',
  'zh-CN-YunjianNeural',
  'zh-CN-YunyangNeural',
  'zh-CN-YunxiaNeural',
  'zh-CN-liaoning-XiaobeiNeural',
  'zh-CN-shaanxi-XiaoniNeural',
  'zh-TW-HsiaoChenNeural',
  'zh-TW-YunJheNeural',
  'zh-HK-HiuMaanNeural',
  'zh-HK-WanLungNeural',
]);
const DEFAULT_VOICE = 'zh-CN-XiaoxiaoNeural';

async function secMsGec(): Promise<string> {
  const ticks = Math.floor(Date.now() / 1000 + 11644473600);
  const rounded = ticks - (ticks % 300);
  const input = String(rounded) + TRUSTED_CLIENT_TOKEN;
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
}

function buildSsml(text: string, voice: string): string {
  const safe = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='zh-CN'>"
    + "<voice name='" + voice + "'>"
    + "<prosody rate='+0%' pitch='+0Hz'>" + safe + '</prosody>'
    + '</voice></speak>';
}

async function edgeTts(text: string, voice: string): Promise<Uint8Array> {
  const gec = await secMsGec();
  const url = 'wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1'
    + '?TrustedClientToken=' + TRUSTED_CLIENT_TOKEN
    + '&Sec-MS-GEC=' + gec
    + '&Sec-MS-GEC-Version=1-' + CHROMIUM_VERSION;

  return await new Promise<Uint8Array>((resolve, reject) => {
    const ws = new WebSocket(url, {
      headers: {
        Pragma: 'no-cache',
        'Cache-Control': 'no-cache',
        Origin: 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
          + '(KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0',
      },
    });
    const chunks: Buffer[] = [];
    const timer = setTimeout(() => {
      try { ws.terminate(); } catch (e) { /* ignore */ }
      reject(new Error('edge-tts timeout'));
    }, 20000);
    const reqId = crypto.randomUUID().replace(/-/g, '');

    ws.on('open', () => {
      const now = new Date().toString();
      ws.send('X-Timestamp:' + now + '\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n'
        + JSON.stringify({
          context: {
            synthesis: {
              audio: {
                metadataoptions: { sentenceBoundaryEnabled: 'false', wordBoundaryEnabled: 'false' },
                outputFormat: 'audio-24khz-48kbitrate-mono-mp3',
              },
            },
          },
        }));
      ws.send('X-RequestId:' + reqId + '\r\nContent-Type:application/ssml+xml\r\nX-Timestamp:' + now
        + 'Z\r\nPath:ssml\r\n\r\n' + buildSsml(text, voice));
    });

    ws.on('message', (data: Buffer, isBinary: boolean) => {
      if (isBinary) {
        const buf = Buffer.from(data);
        if (buf.length > 2) {
          const headerLen = buf.readUInt16BE(0);
          chunks.push(buf.subarray(2 + headerLen));
        }
        return;
      }
      const s = data.toString();
      if (s.includes('Path:turn.end')) {
        clearTimeout(timer);
        try { ws.close(); } catch (e) { /* ignore */ }
        resolve(Buffer.concat(chunks));
      }
    });

    ws.on('error', (err: Error) => {
      clearTimeout(timer);
      reject(err);
    });
  });
}

Deno.serve(async (req: Request) => {
  const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'POST only' }), {
      status: 405,
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  }

  let body: { text?: string; voice?: string };
  try {
    body = await req.json();
  } catch (e) {
    return new Response(JSON.stringify({ error: 'bad json' }), {
      status: 400,
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  }

  const text = String(body.text || '').slice(0, 600);
  const voice = body.voice && VOICES.has(body.voice) ? body.voice : DEFAULT_VOICE;
  if (!text.trim()) {
    return new Response(JSON.stringify({ error: 'empty text' }), {
      status: 400,
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  }

  try {
    const audio = await edgeTts(text, voice);
    return new Response(audio, {
      headers: { ...cors, 'Content-Type': 'audio/mpeg', 'Cache-Control': 'public, max-age=86400' },
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return new Response(JSON.stringify({ error: msg }), {
      status: 502,
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  }
});