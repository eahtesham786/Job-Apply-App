import nodemailer from "nodemailer";

export const sendMail = async (req, res, next) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "your_email@gmail.com",
        pass: "your_app_password",
      },
    });

    await transporter.sendMail({
      from: "your_email@gmail.com",
      to: req.body.email,
      subject: "Application Received",
      text: "Your job application has been submitted successfully.",
    });

    next();
  } catch (err) {
    console.log(err);
    next();
  }
};
