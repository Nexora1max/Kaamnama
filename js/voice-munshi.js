
"use strict";

// KAAMNAMA AI — VOICE MUNSHI V1

let voiceRecognition = null;

// START VOICE RECOGNITION
function voiceStart() {
  const SR =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SR) {
    msg("Speech recognition not supported. Type your command instead.");

    $("voiceStatus").textContent =
      "Voice unavailable. Type your command manually.";

    return;
  }

  if (voiceRecognition) {
    try {
      voiceRecognition.stop();
    } catch (e) {}
  }

  const rec = new SR();
  voiceRecognition = rec;

  rec.lang = "en-PK";
  rec.interimResults = true;
  rec.continuous = false;

  $("voiceText").value = "";
  $("voiceStatus").textContent = "Listening... Speak now.";

  rec.onresult = e => {
    $("voiceText").value = Array.from(e.results)
      .map(x => x[0].transcript)
      .join(" ");
  };

  rec.onerror = e => {
    $("voiceStatus").textContent =
      "Voice error: " + e.error +
      ". You can type the command manually.";
  };

  rec.onend = () => {
    if (voiceRecognition === rec) {
      voiceRecognition = null;
    }

    $("voiceStatus").textContent =
      "Recording finished. Review the text before saving.";
  };

  try {
    rec.start();
  } catch (e) {
    voiceRecognition = null;

    $("voiceStatus").textContent =
      "Could not start microphone. Try again or type the command.";
  }
}

// PARSE PAYMENT COMMAND
function parseVoicePayment(text) {
  const transcript = text.toLowerCase().trim();

  if (!transcript) {
    throw Error("Pehle voice command record karo ya text likho.");
  }

  const amountMatch =
    transcript.match(/\d[\d,]*(?:\.\d+)?/);

  if (!amountMatch) {
    throw Error("Amount digits mein likho. Example: Ali se 500 rupay wasool huay.");
  }

  const amount = Number(
    amountMatch[0].replace(/,/g, "")
  );

  if (!Number.isFinite(amount) || amount <= 0) {
    throw Error("Valid amount nahi mila.");
  }

  const paymentWords = [
    "wasool", "vasool", "receive", "received",
    "mila", "milay", "mile", "jama", "payment"
  ];

  if (!paymentWords.some(word =>
    transcript.includes(word)
  )) {
    throw Error("Payment command samajh nahi aaya. Wasool huay ya received likho.");
  }

  const matches = D.customers.filter(c => {
    const name = (c.name || "").trim().toLowerCase();

    return name.length > 0 &&
      transcript.includes(name);
  });

  if (matches.length === 0) {
    throw Error("Customer match nahi mila. Exact customer name likho.");
  }

  if (matches.length > 1) {
    throw Error("Multiple customers match ho rahe hain. Naam clear likho.");
  }

  return {
    customer: matches[0],
    amount
  };
}

// SAVE CUSTOMER PAYMENT
async function voiceSavePayment() {
  const button = $("voiceSaveBtn");
  button.disabled = true;

  try {
    if (!businessId || !user) {
      throw Error("Business login required.");
    }

    const result = parseVoicePayment(
      $("voiceText").value
    );

    const customer = result.customer;
    const amount = result.amount;
    const due = customerDue(customer);

    if (due <= 0) {
      throw Error("Is customer ka outstanding balance nahi hai.");
    }

    if (amount > due + 0.000001) {
      throw Error(
        "Customer ka outstanding sirf " +
        money(due) + " hai."
      );
    }

    const approved = confirm(
      "CONFIRM CUSTOMER PAYMENT\n\n" +
      "Customer: " + customer.name + "\n" +
      "Amount: " + money(amount) + "\n" +
      "Current outstanding: " + money(due) + "\n" +
      "Remaining balance: " + money(due - amount) +
      "\n\nSave this payment?"
    );

    if (!approved) {
      $("voiceStatus").textContent =
        "Payment not saved. Review or change the command.";

      return;
    }

    const { error } = await db
      .from("payments")
      .insert({
        business_id: businessId,
        payment_type: "received",
        amount: amount,
        customer_id: customer.id,
        supplier_id: null,
        notes: "Recorded using Voice Munshi"
      });

    if (error) throw error;

    $("voiceStatus").textContent =
      "Payment saved successfully for " +
      customer.name + ".";

    $("voiceText").value = "";

    await loadAll();

    msg("Voice Munshi: Payment saved successfully.");

  } catch (e) {
    console.error(e);

    $("voiceStatus").textContent =
      e.message || "Payment could not be saved.";

  } finally {
    button.disabled = false;
  }
}
