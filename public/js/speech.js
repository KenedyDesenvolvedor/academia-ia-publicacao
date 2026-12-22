/* LingoPulse-compatible speech module for Academia IA.
 * Web Speech API only: no external service, API key, or network request.
 */
(function (global) {
  "use strict";
  const supported = typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined";
  let parts = [];
  let index = 0;
  let runId = 0;
  let activeCallbacks = {};

  function getVoices(language) {
    if (!supported) return [];
    const prefix = String(language || "pt-BR").split("-")[0].toLowerCase();
    return window.speechSynthesis.getVoices().filter(function (voice) {
      return String(voice.lang || "").toLowerCase().startsWith(prefix);
    });
  }

  function splitText(value, limit) {
    const text = String(value || "").replace(/\s+/g, " ").trim();
    if (!text) return [];
    const sentences = text.match(/[^.!?;:]+[.!?;:]*/g) || [text];
    const chunks = [];
    let current = "";
    sentences.forEach(function (sentence) {
      const part = sentence.trim();
      if (!part) return;
      if (current && (current + " " + part).length > limit) {
        chunks.push(current);
        current = "";
      }
      if (part.length > limit) {
        let rest = part;
        while (rest.length > limit) {
          let cut = rest.lastIndexOf(" ", limit);
          if (cut < Math.floor(limit * 0.55)) cut = limit;
          chunks.push(rest.slice(0, cut).trim());
          rest = rest.slice(cut).trim();
        }
        current = rest;
      } else {
        current = current ? current + " " + part : part;
      }
    });
    if (current) chunks.push(current);
    return chunks;
  }

  function notifyStatus(message) {
    if (typeof activeCallbacks.onStatus === "function") {
      activeCallbacks.onStatus(message);
    }
  }

  function playNext(run) {
    if (run !== runId) return;
    if (index >= parts.length) {
      notifyStatus("Leitura concluída.");
      return;
    }
    const options = activeCallbacks;
    const utterance = new SpeechSynthesisUtterance(parts[index]);
    utterance.lang = options.language || "pt-BR";
    utterance.rate = Number.isFinite(options.rate) ? options.rate : 0.85;
    utterance.pitch = Number.isFinite(options.pitch) ? options.pitch : 1;
    if (options.voice) utterance.voice = options.voice;
    utterance.onstart = function () {
      if (run !== runId) return;
      if (typeof options.onProgress === "function") {
        options.onProgress(index + 1, parts.length);
      }
    };
    utterance.onend = function () {
      if (run !== runId) return;
      index += 1;
      playNext(run);
    };
    utterance.onerror = function (event) {
      if (run !== runId || event.error === "canceled" || event.error === "interrupted") return;
      notifyStatus("Não foi possível continuar a leitura. Tente selecionar outra voz.");
      if (typeof options.onError === "function") options.onError(event);
    };
    window.speechSynthesis.speak(utterance);
  }

  function speak(text, language, options) {
    if (!supported) {
      return { ok: false, reason: "unsupported" };
    }
    const settings = options || {};
    const normalized = String(text || "").trim();
    if (!normalized) return { ok: false, reason: "empty" };

    runId += 1;
    const run = runId;
    window.speechSynthesis.cancel();
    activeCallbacks = Object.assign({}, settings, {
      language: language || "pt-BR",
      rate: Number.isFinite(Number(settings.rate)) ? Number(settings.rate) : 0.85,
      pitch: Number.isFinite(Number(settings.pitch)) ? Number(settings.pitch) : 1
    });
    parts = splitText(normalized, 1600);
    index = 0;
    notifyStatus("Preparando leitura…");
    playNext(run);
    return { ok: true, parts: parts.length };
  }

  function pause() {
    if (supported && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      notifyStatus("Leitura pausada.");
      return true;
    }
    return false;
  }

  function resume() {
    if (supported && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      notifyStatus("Retomando leitura…");
      return true;
    }
    return false;
  }

  function stop() {
    runId += 1;
    if (supported) window.speechSynthesis.cancel();
    parts = [];
    index = 0;
    notifyStatus("Leitura interrompida.");
  }

  global.KenySpeech = {
    speak: speak,
    pause: pause,
    resume: resume,
    stop: stop,
    getVoices: getVoices,
    isSupported: function () { return supported; }
  };
})(window);
