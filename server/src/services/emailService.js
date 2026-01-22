import transporter from '../config/mail.js';
import logger from '../utils/logger.js';

class EmailService {
  // Send application confirmation email to job seeker
  async sendApplicationConfirmation(userEmail, userName, jobTitle, companyName) {
    try {
      const mailOptions = {
        from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
        to: userEmail,
        subject: 'Application Submitted Successfully',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #4f46e5;">Application Submitted Successfully!</h2>
            <p>Dear ${userName},</p>
            <p>Your application for the position of <strong>${jobTitle}</strong> at <strong>${companyName}</strong> has been successfully submitted.</p>
            <p>We will review your application and get back to you soon.</p>
            <p>Best regards,<br>${process.env.FROM_NAME} Team</p>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      logger.info(`Application confirmation email sent to ${userEmail}`);
    } catch (error) {
      logger.error(`Error sending email: ${error.message}`);
    }
  }

  // Send new application notification to employer
  async sendNewApplicationNotification(employerEmail, jobTitle, applicantName) {
    try {
      const mailOptions = {
        from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
        to: employerEmail,
        subject: 'New Job Application Received',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #4f46e5;">New Application Received</h2>
            <p>You have received a new application for the position of <strong>${jobTitle}</strong>.</p>
            <p>Applicant: <strong>${applicantName}</strong></p>
            <p>Please login to your dashboard to review the application.</p>
            <p>Best regards,<br>${process.env.FROM_NAME} Team</p>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      logger.info(`New application notification sent to ${employerEmail}`);
    } catch (error) {
      logger.error(`Error sending email: ${error.message}`);
    }
  }

  // Send application status update email
  async sendStatusUpdateEmail(userEmail, userName, jobTitle, status) {
    try {
      let message = '';
      let subject = '';

      switch (status) {
        case 'shortlisted':
          subject = 'Congratulations! You\'ve been Shortlisted';
          message = `Congratulations! Your application for <strong>${jobTitle}</strong> has been shortlisted. We will contact you soon for the next steps.`;
          break;
        case 'rejected':
          subject = 'Application Update';
          message = `Thank you for your interest in the position of <strong>${jobTitle}</strong>. After careful consideration, we have decided to move forward with other candidates.`;
          break;
        case 'hired':
          subject = 'Congratulations! Job Offer';
          message = `Congratulations! We are pleased to offer you the position of <strong>${jobTitle}</strong>. We will contact you with further details.`;
          break;
        default:
          return;
      }

      const mailOptions = {
        from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
        to: userEmail,
        subject: subject,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #4f46e5;">Application Status Update</h2>
            <p>Dear ${userName},</p>
            <p>${message}</p>
            <p>Best regards,<br>${process.env.FROM_NAME} Team</p>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      logger.info(`Status update email sent to ${userEmail}`);
    } catch (error) {
      logger.error(`Error sending email: ${error.message}`);
    }
  }

  // Send welcome email
  async sendWelcomeEmail(userEmail, userName, role) {
    try {
      const mailOptions = {
        from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
        to: userEmail,
        subject: 'Welcome to Job Portal',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #4f46e5;">Welcome to Job Portal!</h2>
            <p>Dear ${userName},</p>
            <p>Thank you for registering as a <strong>${role}</strong> on our platform.</p>
            <p>You can now ${role === 'jobseeker' ? 'browse and apply for jobs' : 'post jobs and find candidates'}.</p>
            <p>Best regards,<br>${process.env.FROM_NAME} Team</p>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      logger.info(`Welcome email sent to ${userEmail}`);
    } catch (error) {
      logger.error(`Error sending email: ${error.message}`);
    }
  }
}

export default new EmailService();