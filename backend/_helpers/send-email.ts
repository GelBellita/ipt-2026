import { Resend } from 'resend';
import config from '../config';

const resend = config.resendApiKey ? new Resend(config.resendApiKey) : null;

export default async function sendEmail({ to, subject, html, from = config.emailFrom }: any) {
    if (!resend) {
        // No email provider configured (demo mode): log instead of sending
        console.log(`[email not sent] to=${to} subject="${subject}"`);
        return;
    }
    await resend.emails.send({
        from,
        to,
        subject,
        html
    });
}