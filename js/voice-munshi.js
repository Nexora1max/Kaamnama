
"use strict";

// KAAMNAMA AI — VOICE MUNSHI

let voiceRecognition = null;
let voiceTranscript = "";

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

  voiceRecognition = new SpeechRecognition();

  voiceRecognition.lang = "ur-PK";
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
    if (status) {
      status.textContent = "Voice error: " + event.error;
    }
  };

  voiceRecognition.onend = () => {
    if (status) status.textContent = "Voice recording finished.";
  };

  voiceRecognition.start();
}

// STOP VOICE INPUT
function stopVoiceMunshi() {
  if (voiceRecognition) {
    voiceRecognition.stop();
  }
}

// SAVE VOICE NOTE
function saveVoiceMunshi() {
  const text = $("voiceText")?.value?.trim();

  if (!text) {
    msg("Pehle voice note record karo.");
    return;
  }

  const notes = JSON.parse(
    sessionStorage.getItem("kaamnamaVoiceNotes") || "[]"
  );

  notes.push({
    text,
    createdAt: new Date().toISOString()
  });

  sessionStorage.setItem(
    "kaamnamaVoiceNotes",
    JSON.stringify(notes)
  );

  voiceTranscript = "";

  if ($("voiceText")) $("voiceText").value = "";

  msg("Voice note saved in this browser session.");
}

// CONNECT VOICE BUTTONS
function initVoiceMunshi() {
  $("voiceBtn")?.addEventListener("click", startVoiceMunshi);
  $("voiceSaveBtn")?.addEventListener("click", saveVoiceMunshi);
}
