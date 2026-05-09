const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async ({ to, subject, html }) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'EmpowerHub <noreply@empowerhub.ng>',
      to,
      subject,
      html,
    };
    await transporter.sendMail(mailOptions);
    console.log(`✉️ Email sent to ${to}`);
  } catch (error) {
    console.error('Email send error:', error.message);
  }
};

const applicationApprovedEmail = (userName, programTitle) => `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
    <div style="background: linear-gradient(135deg, #0a5c36, #1a7a4a); padding: 30px; text-align: center;">
      <h1 style="color: white; margin: 0; font-size: 28px;">🎉 Congratulations!</h1>
      <p style="color: #a8e6c0; margin: 10px 0 0;">EmpowerHub Notification</p>
    </div>
    <div style="padding: 30px;">
      <p style="font-size: 16px; color: #333;">Dear <strong>${userName}</strong>,</p>
      <p style="font-size: 16px; color: #333; line-height: 1.6;">
        We are pleased to inform you that your application for the program 
        <strong style="color: #0a5c36;">"${programTitle}"</strong> has been 
        <strong style="color: #28a745;">APPROVED</strong>.
      </p>
      <div style="background: #f0fff4; border-left: 4px solid #28a745; padding: 15px; border-radius: 4px; margin: 20px 0;">
        <p style="margin: 0; color: #155724;">You will be contacted shortly with further instructions. Please log in to your EmpowerHub dashboard for more details.</p>
      </div>
      <p style="font-size: 14px; color: #666;">Congratulations on this achievement! Keep empowering yourself.</p>
      <div style="text-align: center; margin-top: 30px;">
        <a href="${process.env.CLIENT_URL}/dashboard" style="background: #0a5c36; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-size: 16px;">View Dashboard</a>
      </div>
    </div>
    <div style="background: #f8f9fa; padding: 15px; text-align: center; border-top: 1px solid #e0e0e0;">
      <p style="margin: 0; font-size: 12px; color: #999;">© ${new Date().getFullYear()} EmpowerHub Nigeria. All rights reserved.</p>
    </div>
  </div>
`;

const applicationRejectedEmail = (userName, programTitle, reason = '') => `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
    <div style="background: linear-gradient(135deg, #1a3a5c, #2a5a8c); padding: 30px; text-align: center;">
      <h1 style="color: white; margin: 0; font-size: 28px;">Application Update</h1>
      <p style="color: #a0c4e8; margin: 10px 0 0;">EmpowerHub Notification</p>
    </div>
    <div style="padding: 30px;">
      <p style="font-size: 16px; color: #333;">Dear <strong>${userName}</strong>,</p>
      <p style="font-size: 16px; color: #333; line-height: 1.6;">
        We regret to inform you that your application for 
        <strong style="color: #1a3a5c;">"${programTitle}"</strong> was not successful at this time.
      </p>
      ${reason ? `<div style="background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; border-radius: 4px; margin: 20px 0;"><p style="margin: 0; color: #856404;"><strong>Review note:</strong> ${reason}</p></div>` : ''}
      <p style="font-size: 16px; color: #333; line-height: 1.6;">
        Don't be discouraged! There are many more opportunities available on our platform. We encourage you to apply for other programs.
      </p>
      <div style="text-align: center; margin-top: 30px;">
        <a href="${process.env.CLIENT_URL}/programs" style="background: #1a3a5c; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-size: 16px;">Explore Programs</a>
      </div>
    </div>
    <div style="background: #f8f9fa; padding: 15px; text-align: center; border-top: 1px solid #e0e0e0;">
      <p style="margin: 0; font-size: 12px; color: #999;">© ${new Date().getFullYear()} EmpowerHub Nigeria. All rights reserved.</p>
    </div>
  </div>
`;

module.exports = { sendEmail, applicationApprovedEmail, applicationRejectedEmail };
