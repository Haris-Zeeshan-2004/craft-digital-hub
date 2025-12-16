import nodemailer from "nodemailer";

const transport = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false, // TLS
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

transport.verify((err, success) => {
  if (err) console.error("SMTP Error:", err);
  else console.log("SMTP ready to send emails");
});

export default transport;
