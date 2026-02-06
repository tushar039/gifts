const nodemailer = require("nodemailer");

// 1️⃣ Setup transporter
let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "tusharsharmajnvm2003@gmail.com",          // Apna Gmail
        pass: "tzrtufkc ifkzjqwd",        // Gmail App Password
    },
});

// 2️⃣ Email content
let mailOptions = {
    from: "tusharsharmajnvm2003@gmail.com",
    to: "tusharsharmabtech2026@gmail.com",        // Jise mail bhejni hai
    subject: "🎁 Something Special for You!",
    html: `
        <h2>Hey ! 😄</h2>
        <p>I made something special just for you. 💖</p>
        <p>Type "I promise this is not a scam" and click below to check it out!</p>
        <a href="https://your-deployed-app.com" target="_blank"
           style="display:inline-block;padding:10px 20px;margin-top:10px;background-color:#4CAF50;color:white;text-decoration:none;border-radius:5px;">
           Open My Special Page
        </a>
        <p>Catch you soon! Your friend,</p>
        <b>Tushar 😎</b>
    `,
};

// 3️⃣ Send the email
transporter.sendMail(mailOptions, (error, info) => {
    if (error) return console.log("Error sending email: ", error);
    console.log("✅ Email sent: " + info.response);
});