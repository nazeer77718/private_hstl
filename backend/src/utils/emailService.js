const nodemailer = require('nodemailer');

// Create reusable transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });
};

// Send room allocation email
exports.sendRoomAllocationEmail = async (userEmail, userName, roomNumber, roomType) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
      console.log('Email service not configured. Skipping email notification.');
      return { success: true, message: 'Email service not configured' };
    }

    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: userEmail,
      subject: 'Room Allocation Confirmation - HostelEase',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
          <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 20px; border-radius: 10px;">
            <h2 style="color: #2563eb;">Congratulations! Room Allocated</h2>
            <p>Dear ${userName},</p>
            <p>We are pleased to inform you that your hostel room application has been <strong>approved</strong>.</p>
            <div style="background-color: #eff6ff; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <p><strong>Room Number:</strong> ${roomNumber}</p>
              <p><strong>Room Type:</strong> ${roomType}</p>
            </div>
            <p>Please visit the hostel office for further formalities and key collection.</p>
            <p>Welcome to HostelEase!</p>
            <hr style="margin: 20px 0;">
            <p style="font-size: 12px; color: #666;">This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true, message: 'Email sent successfully' };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, message: 'Failed to send email' };
  }
};

// Send complaint resolution email
exports.sendComplaintResolutionEmail = async (userEmail, userName, complaintTitle, resolution) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
      console.log('Email service not configured. Skipping email notification.');
      return { success: true, message: 'Email service not configured' };
    }

    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: userEmail,
      subject: 'Complaint Resolved - HostelEase',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
          <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 20px; border-radius: 10px;">
            <h2 style="color: #16a34a;">Complaint Resolved</h2>
            <p>Dear ${userName},</p>
            <p>Your complaint has been resolved.</p>
            <div style="background-color: #f0fdf4; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <p><strong>Complaint:</strong> ${complaintTitle}</p>
              <p><strong>Resolution:</strong> ${resolution}</p>
            </div>
            <p>If you have any further concerns, please feel free to raise another complaint.</p>
            <p>Thank you for your patience.</p>
            <hr style="margin: 20px 0;">
            <p style="font-size: 12px; color: #666;">This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true, message: 'Email sent successfully' };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, message: 'Failed to send email' };
  }
};
