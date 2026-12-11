
"use strict";

// KAAMNAMA AI — VOICE MUNSHI V2

let voiceRecognition = null;
let voiceTranscript = "";
let voiceLanguage = "ur-PK";
let voiceIsListening = false;

// BROWSER SUPPORT
function isVoiceSupported() {
  return !!(
    window.SpeechRecognition ||
    window.webkitSpeechRecognition
  );
}

// START VOICE INPUT
function startVoiceMunshi() {
  if (!isVoiceSupported()) {
    msg("Voice input is not supported in this browser.");
    return;
  }

  if (voiceIsListening) {
    msg("Voice recording is already running.");
    return;
  }

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  voiceRecognition = new SpeechRecognition();

  voiceRecognition.lang = voiceLanguage;
  voiceRecognition.continuous = false;
  voiceRecognition.interimResults = true;

  voiceTranscript = "";

  const status = $("voiceStatus");
  const text = $("voiceText");

  if (status) status.textContent = "Listening...";
  if (text) text.value = "";

  voiceRecognition.onstart = () => {
    voiceIsListening = true;
    if (status) status.textContent = "Listening...";
  };

  voiceRecognition.onresult = event => {
    let finalText = "";
    let interimText = "";

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];

      if (result.isFinal) {
        finalText += result[0].transcript;
      } else {
        interimText += result[0].transcript;
      }
    }

    voiceTranscript += finalText;

    if (text) {
      text.value = voiceTranscript + interimText;
    }
  };

  voiceRecognition.onerror = event => {
    voiceIsListening = false;

    if (status) {
      status.textContent = "Voice error: " + event.error;
    }
  };

  voiceRecognition.onend = () => {
    voiceIsListening = false;

    if (status) {
      status.textContent = "Recording finished.";
    }
  };

  try {
    voiceRecognition.start();
  } catch (error) {
    voiceIsListening = false;

    if (status) {
      status.textContent = "Could not start recording.";
    }
  }
}

// CHANGE LANGUAGE
function setVoiceLanguage(language) {
  const allowed = ["ur-PK", "en-US"];

  if (!allowed.includes(language)) return;

  voiceLanguage = language;

  const status = $("voiceStatus");

  if (status) {
    status.textContent =
      language === "ur-PK"
        ? "Language: Urdu"
        : "Language: English";
  }
}

// STOP RECORDING
function stopVoiceMunshi() {
  if (!voiceRecognition || !voiceIsListening) return;

  try {
    voiceRecognition.stop();
  } catch (error) {
    voiceIsListening = false;
  }
}

// GET SAVED NOTES
function getVoiceNotes() {
  try {
    const notes = JSON.parse(
      sessionStorage.getItem("kaamnamaVoiceNotes") || "[]"
    );

    return Array.isArray(notes) ? notes : [];
  } catch (error) {
    return [];
  }
}

// SAVE NOTE
function saveVoiceMunshi() {
  const text = $("voiceText")?.value?.trim();

  if (!text) {
    msg("Pehle voice note record karo.");
    return;
  }

  const notes = getVoiceNotes();

  notes.push({
    id: Date.now(),
    text,
    language: voiceLanguage,
    createdAt: new Date().toISOString()
  });

  try {
    sessionStorage.setItem(
      "kaamnamaVoiceNotes",
      JSON.stringify(notes)
    );

    voiceTranscript = "";

    if ($("voiceText")) {
      $("voiceText").value = "";
    }

    msg("Voice note saved successfully.");
  } catch (error) {
    msg("Could not save voice note.");
  }
}

// INITIALIZE BUTTONS
function initVoiceMunshi() {
  const voiceBtn = $("voiceBtn");
  const saveBtn = $("voiceSaveBtn");
  const stopBtn = $("voiceStopBtn");

  if (voiceBtn && !voiceBtn.dataset.voiceReady) {
    voiceBtn.addEventListener("click", startVoiceMunshi);
    voiceBtn.dataset.voiceReady = "true";
  }

  if (saveBtn && !saveBtn.dataset.voiceReady) {
    saveBtn.addEventListener("click", saveVoiceMunshi);
    saveBtn.dataset.voiceReady = "true";
  }

  if (stopBtn && !stopBtn.dataset.voiceReady) {
    stopBtn.addEventListener("click", stopVoiceMunshi);
    stopBtn.dataset.voiceReady = "true";
  }
}
