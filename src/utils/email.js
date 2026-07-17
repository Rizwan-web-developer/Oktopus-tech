import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({ to, subject, html }) {
  const data = await resend.emails.send({
    from: "Oktopus Tech <info@oktopus-tech.com>",
    to,
    subject,
    html,
  });
  return data;
}
