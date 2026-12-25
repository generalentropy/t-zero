import { beforeEach, expect, it, vi } from "vitest";
import { sendEmail } from "@/server/email";

const { env, send } = vi.hoisted(() => ({
  env: {} as { RESEND_API_KEY?: string; RESEND_FROM?: string },
  send: vi.fn(),
}));

vi.mock("@/server/env", () => ({ env }));
vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

const email = { to: "ada@example.com", subject: "Hello", text: "Hi Ada" };

beforeEach(() => {
  send.mockReset();
  env.RESEND_API_KEY = "test-key";
  env.RESEND_FROM = "t-zero <hello@example.com>";
});

it("sends the email from the configured address", async () => {
  send.mockResolvedValue({ data: { id: "1" }, error: null });

  await sendEmail(email);

  expect(send).toHaveBeenCalledWith({ ...email, from: env.RESEND_FROM });
});

it("throws when Resend refuses the email", async () => {
  send.mockResolvedValue({ data: null, error: { message: "Invalid domain" } });

  await expect(sendEmail(email)).rejects.toThrow("Invalid domain");
});

it("throws before calling Resend when the key is missing", async () => {
  env.RESEND_API_KEY = undefined;

  await expect(sendEmail(email)).rejects.toThrow("RESEND_API_KEY");
  expect(send).not.toHaveBeenCalled();
});
