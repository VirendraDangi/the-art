import { sendEmail } from "../email.js";
import { subcribeToQueue } from "./broker.js";
export const listner = () => {
    subcribeToQueue("USER_CREATED_NOTIFICATION", async (data) => {
        console.log(data);
        const emailBody = registerEmailTemplate
            .replace("{{name}}", data.fullname.firstname)
            .replace("{{company_name}}", "MyCompany")
            .replace("{{year}}", new Date().getFullYear().toString())
            .replace("{{verification_link}}", "https://mycompany.com/verify?token=XYZ");
        await sendEmail({
            to: data.email,
            subject: "Welcome to MyCompany!",
            html: emailBody,
        });
    });
    subcribeToQueue("PAYMENT_SUCESS_NOTIFICATION", async (data) => {
        await sendEmail({
            to: data.email,
            subject: "Payment Successful - Thank You!",
            html: paymentSuccessTemplate(data.username, data.paymentID, "MyCompany")
        });
    });
};
export const registerEmailTemplate = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome Email</title>
</head>
<body style="margin:0; padding:0; font-family: Arial, sans-serif; background-color:#f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f4; padding:20px 0;">
    <tr>
      <td align="center">
        <!-- Main container -->
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff; padding:20px; border-radius:8px;">
          
          <!-- Header -->
          <tr>
            <td align="center" style="padding-bottom:20px;">
              <h2 style="margin:0; color:#333;">Welcome to {{company_name}}!</h2>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="color:#555; font-size:14px; line-height:1.6;">
              <p>Hello {{name}},</p>
              <p>Thank you for registering with us. Please click the button below to verify your email and get started.</p>
              <p style="text-align:center; margin:20px 0;">
                <a href="{{verification_link}}" style="background-color:#007bff; color:#ffffff; padding:12px 24px; text-decoration:none; border-radius:5px; font-weight:bold;">Verify Email</a>
              </p>
              <p>If you did not sign up for {{company_name}}, please ignore this email.</p>
              <p>Thanks,<br>{{company_name}} Team</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="padding-top:20px; font-size:12px; color:#999;">
              &copy; {{year}} {{company_name}}. All rights reserved.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;
export const paymentSuccessTemplate = (username, paymentID, companyName) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Payment Successful</title>
</head>
<body style="margin:0; padding:0; background-color:#f9f9f9; font-family:Arial, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="padding:20px 0; background-color:#f9f9f9;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 2px 8px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td align="center" style="background:#28a745; color:#ffffff; padding:20px;">
              <h1 style="margin:0;">✅ Payment Successful</h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:30px; color:#333; font-size:16px; line-height:1.6;">
              <p>Hi <strong>${username}</strong>,</p>

              <p>We’re happy to let you know that your payment has been <strong>successfully completed</strong>.</p>

              <table width="100%" style="margin:20px 0; border-collapse:collapse;">
                <tr>
                  <td style="padding:8px 0; font-weight:bold;">Payment ID:</td>
                  <td style="padding:8px 0; color:#555;">${paymentID}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0; font-weight:bold;">Status:</td>
                  <td style="padding:8px 0; color:#28a745;">COMPLETED</td>
                </tr>
              </table>

              <p>Thank you for choosing <strong>${companyName}</strong>. You can now continue using all the features without interruption.</p>

              <p style="margin-top:30px;">If you have any questions, feel free to contact our support team.</p>
              <p>— The ${companyName} Team</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="padding:20px; background:#f1f1f1; font-size:12px; color:#777;">
              &copy; ${new Date().getFullYear()} ${companyName}. All rights reserved.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>
`;
//# sourceMappingURL=listner.js.map