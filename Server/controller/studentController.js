import StudentModel from "../Model/Student.js";
import transport from "../Nodemailer/nodemailer.js";

export async function Enquiry(req, res) {
  try {
    const { name, email, phone, course, message } = req.body;

    if (!name || !email || !course) {
      return res.status(400).json({
        success: false,
        message: "Name, Email, and Course are required!",
      });
    }

    const enquiry = await StudentModel.create({
      name,
      email,
      phone: phone || "Not Provided",
      course,
      message: message || "",
    });

    const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
    const SENDER_EMAIL = process.env.SENDER_EMAIL;

    try {
      if (ADMIN_EMAIL && SENDER_EMAIL) {
        // Email to Admin
        await transport.sendMail({
          from: SENDER_EMAIL,
          to: ADMIN_EMAIL,
          subject: `New Student Enquiry - ${name}`,
          html: `
            <h2>New Student Enquiry Received</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || "Not Provided"}</p>
            <p><strong>Course:</strong> ${course}</p>
            <p><strong>Message:</strong> ${message || "No message"}</p>
          `,
        });

        // Email to Student
        await transport.sendMail({
          from: SENDER_EMAIL,
          to: email,
          subject: "Your Enquiry Has Been Received!",
          html: `
            <h3>Hello ${name},</h3>
            <p>Thank you for your enquiry about <strong>${course}</strong>.</p>
            <p>Our team will contact you shortly.</p>
          `,
        });
      }
    } catch (emailErr) {
      console.error("Email sending failed:", emailErr);
    }

    res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully!",
      enquiry,
    });
  } catch (error) {
    console.error("Enquiry Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error. Please try again later.",
    });
  }
}
