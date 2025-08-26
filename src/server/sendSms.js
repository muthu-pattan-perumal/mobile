import nodemailer from "nodemailer";

export async function sendSmsViaEmail(req, res) {
  const { phoneNumber, carrierDomain, message } = req.body;

  try {
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "muthuperumal465@gmail.com",
        pass: "YOUR_APP_PASSWORD" // ⚠️ Gmail App Password, not your real password
      }
    });

    let smsEmail = `${phoneNumber}@${carrierDomain}`;

    await transporter.sendMail({
      from: "muthuperumal465@gmail.com",
      to: smsEmail,
      subject: "",
      text: message
    });

    res.json({ success: true });
  } catch (err) {
    console.error("Error sending SMS:", err);
    res.status(500).json({ success: false, error: err.message });
  }
}
