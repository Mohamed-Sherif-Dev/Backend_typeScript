import { mailer } from "../../utils/mailer";

export const sendOTPEmail = async (email: string, otp: string) => {
  await mailer.sendMail({
    from: `"NexaCommerce" <no-reply@nexacommerce.dev>`,
    to: email,
    subject: "Verify your account",
    html: `
      <h2 style="text-align: center; color: #ff0000">Your OTP Code</h2>
      <p>Use this code to verify your account:</p>
      <h1 style="text-align: center">${otp}</h1>
      <p>This code expires in 10 minutes.</p>
    `,
  });
};