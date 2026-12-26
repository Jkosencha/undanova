import { initBotId } from "botid/client/core";

/**
 * Invisible bot check for the contact form (Vercel BotID, free Basic level).
 * It covers the form's server action, which posts to /contact, and its script
 * loads only when the form is sent. The server side is in app/contact/actions.ts;
 * both must use the same checkLevel.
 */
initBotId({
  protect: [{ path: "/contact", method: "POST", advancedOptions: { checkLevel: "basic" } }],
});
