
"use strict";

// KAAMNAMA AI — VOICE MUNSHI

let voiceRecognition = null;
let voiceTranscript = "";
let voiceLanguage = "ur-PK";

// CHECK BROWSER SUPPORT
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

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (voiceRecognition) {
    try {
      voiceRecognition.stop();
    } catch (error) {}
  }

  voiceRecognition = new SpeechRecognition();

  voiceRecognition.lang = voiceLanguage;
  voiceRecognition.continuous = false;
  voiceRecognition.interimResults = true;

  voiceTranscript = "";

  const status = $("voiceStatus");
  const text = $("voiceText");

  if (status) status.textContent = "Listening...";
  if (text) text.value = "";

  voiceRecognition.onresult = event => {
    let finalText = "";
    let interimText = "";

    for (
      let i = event.resultIndex;
      i < event.results.length;
      i++
    ) {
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
    if (status) {
      status.textContent =
        "Voice error: " + event.error;
    }
  };

  voiceRecognition.onend = () => {
    if (status) {
      status.textContent = "Recording finished.";
    }
  };

  try {
    voiceRecognition.start();
  } catch (error) {
    if (status) {
      status.textContent = "Could not start recording.";
    }
  }
}

// CHANGE VOICE LANGUAGE
function setVoiceLanguage(language) {
  const allowed = ["ur-PK", "en-US"];

  if (!allowed.includes(language)) return;

  voiceLanguage = language;

  if ($("voiceStatus")) {
    $("voiceStatus").textContent =
      language === "ur-PK"
        ? "Language: Urdu"
        : "Language: English";
  }
}

// STOP VOICE INPUT
function stopVoiceMunshi() {
  if (voiceRecognition) {
    try {
      voiceRecognition.stop();
    } catch (error) {}
  }
}

// READ SAVED NOTES SAFELY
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

// SAVE VOICE NOTE
function saveVoiceMunshi() {
  const text = $("voiceText")?.value?.trim();

  if (!text) {
    msg("Pehle voice note record karo.");
    return;
  }

  const notes = getVoiceNotes();

  notes.push({
    id: Date.now(),
    text: text,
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

// CONNECT VOICE BUTTONS
function initVoiceMunshi() {
  const voiceBtn = $("voiceBtn");
  const saveBtn = $("voiceSaveBtn");

  if (voiceBtn && !voiceBtn.dataset.voiceReady) {
    voiceBtn.addEventListener(
      "click",
      startVoiceMunshi
    );

    voiceBtn.dataset.voiceReady = "true";
  }

  if (saveBtn && !saveBtn.dataset.voiceReady) {
    saveBtn.addEventListener(
      "click",
      saveVoiceMunshi
    );

    saveBtn.dataset.voiceReady = "true";
  }
}
