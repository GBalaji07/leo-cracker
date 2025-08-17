const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS,
  },
});

const sendMail = (order) => {
  const mailOptions = {
    from: process.env.EMAIL,
    to: process.env.EMAIL,
    subject: "🛒 New Order Received",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2 style="color:#2c3e50;">📦 New Order Received</h2>

        <h3>👤 Customer Details</h3>
        <p><strong>Name:</strong> ${order.name}</p>
        <p><strong>Mobile:</strong> ${order.mobile}</p>
        <p><strong>Email:</strong> ${order.email}</p>
        <p><strong>Address:</strong> ${order.address}</p>
        <p><strong>District:</strong> ${order.district}</p>

        <h3>🛍️ Ordered Items</h3>
        <table border="1" cellspacing="0" cellpadding="8" style="border-collapse: collapse; width: 100%;">
          <thead style="background-color:#f4f4f4;">
            <tr>
              <th align="left">Product</th>
              <th align="center">Quantity</th>
              <th align="right">Price</th>
              <th align="right">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            ${order.items.map(item => `
              <tr>
                <td>${item.name}</td>
                <td align="center">${item.quantity}</td>
                <td align="right">₹${item.price}</td>
                <td align="right">₹${item.price * item.quantity}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>

        <h2 style="margin-top:20px; color:#27ae60;">💰 Total: ₹${order.total}</h2>
      </div>
    `,
  };

  transporter.sendMail(mailOptions, (err, info) => {
    if (err) {
      console.log("❌ Error sending email:", err);
    } else {
      console.log("✅ Email sent:", info.response);
    }
  });
};

module.exports = sendMail;
