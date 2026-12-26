"use server";

import { checkBotId } from "botid/server";
import {
  type ContactErrors,
  type ContactValues,
  HONEYPOT_FIELD,
  isEmail,
  readContactForm,
  serviceOptions,
  validateContact,
} from "@/lib/contact";
import { site } from "@/lib/site";
import { spamReasons } from "@/lib/spam";

export type ContactState =
  | { status: "idle" }
  | { status: "success"; name: string }
  | { status: "invalid"; errors: ContactErrors; values: ContactValues }
  | { status: "error"; values: ContactValues };

const labelFor = (options: { value: string; label: string }[], value: string) =>
  options.find((o) => o.value === value)?.label ?? "Not given";

function formatEmail(v: ContactValues, spam: string[]) {
  return [
    ...(spam.length > 0 ? [`Possible spam: ${spam.join(", ")}.`, ""] : []),
    `Name: ${v.name}`,
    `Organization: ${v.organisation || "Not given"}`,
    `Email: ${v.email}`,
    `Phone: ${v.phone || "Not given"}`,
    `Service of interest: ${labelFor(serviceOptions, v.service)}`,
    "",
    "Project description:",
    v.message,
  ].join("\n");
}

/**
 * Vercel BotID's verdict on this request. If the check itself fails, let the
 * inquiry through: a little spam is better than losing a real client.
 */
async function isBot() {
  try {
    return (await checkBotId({ advancedOptions: { checkLevel: "basic" } })).isBot;
  } catch (error) {
    console.error("[contact] Bot check unavailable", error);
    return false;
  }
}

export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = readContactForm(formData);

  // Spam trap: bots fill in the hidden field. Pretend it worked and send nothing.
  const honeypot = formData.get(HONEYPOT_FIELD);
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return { status: "success", name: values.name };
  }

  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return { status: "invalid", errors, values };
  }

  // The form then suggests emailing us, in case a real person is ever caught.
  if (await isBot()) {
    console.warn("[contact] Blocked by the bot check");
    return { status: "error", values };
  }

  const spam = spamReasons(values);
  const subject = `${spam.length > 0 ? "[Possible spam] " : ""}New inquiry from ${values.name}${values.organisation ? ` (${values.organisation})` : ""}`;
  const text = formatEmail(values, spam);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // No key yet (e.g. local development): log it so nothing is lost, and still show success.
    console.log("[contact] RESEND_API_KEY not set. Submission:\n" + subject + "\n\n" + text);
    return { status: "success", name: values.name };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "UndaNova website <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || site.email],
        reply_to: isEmail(values.email) ? values.email : undefined,
        subject,
        text,
      }),
    });

    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text());
      return { status: "error", values };
    }
    return { status: "success", name: values.name };
  } catch (error) {
    console.error("[contact] Failed to send", error);
    return { status: "error", values };
  }
}
