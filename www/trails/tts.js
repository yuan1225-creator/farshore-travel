(function () {
  const BASE = (window.SUPABASE_URL || '').replace(/\/$/, '');
  const KEY = window.SUPABASE_KEY || '';
  const ENDPOINT = BASE ? BASE + '/functions/v1/tts' : '';
  let audio = null;

  function stop() {
    if (audio) {
      try { audio.pause(); } catch (e) { /* ignore */ }
      audio = null;
    }
  }

  async function speak(text, voice) {
    if (!ENDPOINT || !text) return false;
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: KEY,
          Authorization: 'Bearer ' + KEY,
        },
        body: JSON.stringify({ text: String(text).slice(0, 600), voice: voice || '' }),
      });
      if (!res.ok) return false;
      const type = res.headers.get('content-type') || '';
      if (type.indexOf('audio') < 0) return false;
      const blob = await res.blob();
      if (blob.size < 1000) return false;
      stop();
      audio = new Audio(URL.createObjectURL(blob));
      await audio.play();
      return true;
    } catch (e) {
      return false;
    }
  }

  window.FARSHORE_TTS = {
    speak: speak,
    stop: stop,
    endpoint: ENDPOINT,
    ready: Boolean(ENDPOINT),
  };
})();