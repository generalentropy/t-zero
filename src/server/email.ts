import "server-only";
import { Resend } from "resend";
import { env } from "@/server/env";

type Email = {
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
};

/**
 * Sends an email with Resend, and throws if it was not accepted.
 * Await it before you tell the user that the email was sent.
 */
export async function sendEmail(email: Email) {
  if (!env.RESEND_API_KEY || !env.RESEND_FROM) {
    throw new Error("RESEND_API_KEY or RESEND_FROM is not set: check .env");
  }

  const resend = new Resend(env.RESEND_API_KEY);
  // Resend returns its errors instead of throwing them
  const { error } = await resend.emails.send({
    from: env.RESEND_FROM,
    ...email,
  });

  if (error) throw new Error(`Email not sent: ${error.message}`);
}
