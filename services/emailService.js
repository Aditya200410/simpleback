const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  const user = (process.env.EMAIL_USER || 'CyberAtrix1@gmail.com').trim();
  const pass = (process.env.EMAIL_PASS || '').replace(/\s+/g, '');
  return nodemailer.createTransport({
    service: 'gmail',
    family: 4,
    auth: {
      user,
      pass
    }
  });
};

// Email templates
const emailTemplates = {
  enrollmentConfirmation: (enrollment) => {
    const serviceName = enrollment.courseName || enrollment.grcServiceName || enrollment.solutionName || 'Service';
    const serviceAmount = enrollment.courseAmount || enrollment.grcServiceAmount || enrollment.solutionAmount || 0;
    const typeLabel = enrollment.courseName ? 'Course' : 'Service';

    return {
      subject: `Enrollment Confirmation - ${serviceName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px;">Enrollment Confirmation</h1>
            <p style="margin: 10px 0 0 0; font-size: 16px;">Welcome to Cyberatrix Solutions!</p>
          </div>
          
          <div style="padding: 30px; background: #f8f9fa;">
            <h2 style="color: #333; margin-top: 0;">Hello ${enrollment.fullName}!</h2>
            
            <p>Thank you for your enrollment. Here are your details:</p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h3 style="color: #667eea; margin-top: 0;">Enrollment Details</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Enrollment ID:</td>
                  <td style="padding: 8px 0; color: #333;">${enrollment.enrollmentId}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">${typeLabel} Name:</td>
                  <td style="padding: 8px 0; color: #333;">${serviceName}</td>
                </tr>
                ${enrollment.batchName ? `
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Batch:</td>
                  <td style="padding: 8px 0; color: #333;">${enrollment.batchName}</td>
                </tr>
                ` : ''}
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Enrollment Type:</td>
                  <td style="padding: 8px 0; color: #333;">${enrollment.enrollmentType}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Status:</td>
                  <td style="padding: 8px 0; color: #333;">
                    <span style="background: ${enrollment.status === 'Approved' ? '#d4edda' : '#fff3cd'}; color: ${enrollment.status === 'Approved' ? '#155724' : '#856404'}; padding: 4px 8px; border-radius: 4px; font-size: 12px;">
                      ${enrollment.status}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Payment Status:</td>
                  <td style="padding: 8px 0; color: #333;">
                    <span style="background: ${enrollment.paymentStatus === 'Paid' || enrollment.paymentStatus === 'Free' ? '#d4edda' : '#fff3cd'}; color: ${enrollment.paymentStatus === 'Paid' || enrollment.paymentStatus === 'Free' ? '#155724' : '#856404'}; padding: 4px 8px; border-radius: 4px; font-size: 12px;">
                      ${enrollment.paymentStatus}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Amount:</td>
                  <td style="padding: 8px 0; color: #333;">₹${serviceAmount}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Enrollment Date:</td>
                  <td style="padding: 8px 0; color: #333;">${new Date(enrollment.enrollmentDate).toLocaleDateString('en-IN')}</td>
                </tr>
              </table>
            </div>
            
            ${enrollment.status === 'Approved' ? `
            <div style="background: #d4edda; border: 1px solid #c3e6cb; color: #155724; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <h4 style="margin: 0 0 10px 0;">🎉 Congratulations!</h4>
              <p style="margin: 0;">Your enrollment has been approved! You can now start learning.</p>
            </div>
            ` : `
            <div style="background: #fff3cd; border: 1px solid #ffeaa7; color: #856404; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <h4 style="margin: 0 0 10px 0;">⏳ Pending Approval</h4>
              <p style="margin: 0;">Your enrollment is pending approval. We'll review your application and get back to you soon.</p>
            </div>
            `}
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h3 style="color: #667eea; margin-top: 0;">Next Steps</h3>
              <ul style="color: #555; line-height: 1.6;">
                <li>Check your email regularly for updates</li>
                <li>If you have any questions, contact our support team</li>
                <li>Once approved, you'll receive access to course materials</li>
                <li>Complete the course to receive your certificate</li>
              </ul>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}" style="background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
                Visit Our Website
              </a>
            </div>
          </div>
          
          <div style="background: #333; color: white; padding: 20px; text-align: center; font-size: 14px;">
            <p style="margin: 0;">© 2024 Cyberatrix Solutions. All rights reserved.</p>
            <p style="margin: 5px 0 0 0;">For support, contact us at sales@cyberatrix.com.com</p>
          </div>
        </div>
      `
    };
  },

  adminNotification: (enrollment) => {
    const serviceName = enrollment.courseName || enrollment.grcServiceName || enrollment.solutionName || 'Service';
    const serviceAmount = enrollment.courseAmount || enrollment.grcServiceAmount || enrollment.solutionAmount || 0;
    const isCourse = !!enrollment.courseName;
    const typeLabel = isCourse ? 'Course' : (enrollment.grcServiceName ? 'GRC Service' : 'Solution');
    const headerTitle = `New ${typeLabel} Request`;
    const subTitle = `A new request has been submitted for one of your ${typeLabel.toLowerCase()}s. Here are the details:`;

    return {
      subject: `New Request - ${serviceName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px;">New Request Alert</h1>
            <p style="margin: 10px 0 0 0; font-size: 16px;">Admin Notification</p>
          </div>
          
          <div style="padding: 30px; background: #f8f9fa;">
            <h2 style="color: #333; margin-top: 0;">${headerTitle}</h2>
            
            <p>${subTitle}</p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h3 style="color: #667eea; margin-top: 0;">Client Information</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Name:</td>
                  <td style="padding: 8px 0; color: #333;">${enrollment.fullName}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Email:</td>
                  <td style="padding: 8px 0; color: #333;">${enrollment.email}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Phone:</td>
                  <td style="padding: 8px 0; color: #333;">${enrollment.phone}</td>
                </tr>
                ${enrollment.company ? `
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Company:</td>
                  <td style="padding: 8px 0; color: #333;">${enrollment.company}</td>
                </tr>
                ` : ''}
                ${enrollment.experience ? `
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Experience:</td>
                  <td style="padding: 8px 0; color: #333;">${enrollment.experience}</td>
                </tr>
                ` : ''}
                ${enrollment.howDidYouHear ? `
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Source:</td>
                  <td style="padding: 8px 0; color: #333;">${enrollment.howDidYouHear}</td>
                </tr>
                ` : ''}
              </table>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h3 style="color: #667eea; margin-top: 0;">${typeLabel} Information</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Request ID:</td>
                  <td style="padding: 8px 0; color: #333;">${enrollment.enrollmentId}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">${typeLabel}:</td>
                  <td style="padding: 8px 0; color: #333;">${serviceName}</td>
                </tr>
                ${enrollment.batchName ? `
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Batch:</td>
                  <td style="padding: 8px 0; color: #333;">${enrollment.batchName}</td>
                </tr>
                ` : ''}
                ${enrollment.preferredStartDate ? `
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Preferred Start Date:</td>
                  <td style="padding: 8px 0; color: #333;">${new Date(enrollment.preferredStartDate).toLocaleDateString('en-IN')}</td>
                </tr>
                ` : ''}
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Amount:</td>
                  <td style="padding: 8px 0; color: #333;">₹${serviceAmount}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Date:</td>
                  <td style="padding: 8px 0; color: #333;">${new Date(enrollment.enrollmentDate).toLocaleDateString('en-IN')}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Status:</td>
                  <td style="padding: 8px 0; color: #333;">
                    <span style="background: ${enrollment.status === 'Approved' ? '#d4edda' : '#fff3cd'}; color: ${enrollment.status === 'Approved' ? '#155724' : '#856404'}; padding: 4px 8px; border-radius: 4px; font-size: 12px;">
                      ${enrollment.status}
                    </span>
                  </td>
                </tr>
              </table>
            </div>
            
            ${enrollment.motivation ? `
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h3 style="color: #667eea; margin-top: 0;">Motivation / Notes</h3>
              <p style="color: #555; line-height: 1.6; margin: 0; white-space: pre-wrap;">${enrollment.motivation}</p>
            </div>
            ` : ''}

            ${enrollment.learningGoals ? `
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h3 style="color: #667eea; margin-top: 0;">Goals / Requirements</h3>
              <p style="color: #555; line-height: 1.6; margin: 0; white-space: pre-wrap;">${enrollment.learningGoals}</p>
            </div>
            ` : ''}
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.ADMIN_URL || 'http://localhost:3001'}/enrollments" style="background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
                View in Admin Panel
              </a>
            </div>
          </div>
          
          <div style="background: #333; color: white; padding: 20px; text-align: center; font-size: 14px;">
            <p style="margin: 0;">© ${new Date().getFullYear()} Cyberatrix Solutions. All rights reserved.</p>
          </div>
        </div>
      `
    };
  },

  adminReply: (enrollment, replyMessage, adminName) => {
    return {
      subject: `Re: Your Enrollment - ${enrollment.courseName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px;">Reply from Admin</h1>
            <p style="margin: 10px 0 0 0; font-size: 16px;">Cyberatrix Solutions</p>
          </div>
          
          <div style="padding: 30px; background: #f8f9fa;">
            <h2 style="color: #333; margin-top: 0;">Hello ${enrollment.fullName}!</h2>
            
            <p>We have a response regarding your enrollment in <strong>${enrollment.courseName}</strong>:</p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h3 style="color: #667eea; margin-top: 0;">Admin Response</h3>
              <div style="background: #f8f9fa; padding: 15px; border-left: 4px solid #667eea; margin: 10px 0;">
                <p style="margin: 0; color: #555; line-height: 1.6;">${replyMessage}</p>
              </div>
              <p style="margin: 10px 0 0 0; font-size: 14px; color: #666;">
                <strong>From:</strong> ${adminName}<br>
                <strong>Date:</strong> ${new Date().toLocaleDateString('en-IN')}
              </p>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h3 style="color: #667eea; margin-top: 0;">Your Enrollment Details</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Enrollment ID:</td>
                  <td style="padding: 8px 0; color: #333;">${enrollment.enrollmentId}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Course:</td>
                  <td style="padding: 8px 0; color: #333;">${enrollment.courseName}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Status:</td>
                  <td style="padding: 8px 0; color: #333;">
                    <span style="background: ${enrollment.status === 'Approved' ? '#d4edda' : '#fff3cd'}; color: ${enrollment.status === 'Approved' ? '#155724' : '#856404'}; padding: 4px 8px; border-radius: 4px; font-size: 12px;">
                      ${enrollment.status}
                    </span>
                  </td>
                </tr>
              </table>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}" style="background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
                Visit Our Website
              </a>
            </div>
          </div>
          
          <div style="background: #333; color: white; padding: 20px; text-align: center; font-size: 14px;">
            <p style="margin: 0;">© 2024 Cyberatrix Solutions. All rights reserved.</p>
            <p style="margin: 5px 0 0 0;">For support, contact us at sales@cyberatrix.com.com</p>
          </div>
        </div>
      `
    };
  },

  queryNotification: (query) => {
    return {
      subject: `New Inquiry: ${query.subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #3b82f6 0%, #6366f1 100%); color: white; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px;">New Contact Inquiry</h1>
            <p style="margin: 10px 0 0 0; font-size: 16px;">CyberAtrix Professional Services</p>
          </div>
          
          <div style="padding: 30px; background: #f8f9fa;">
            <h2 style="color: #333; margin-top: 0;">Inquiry Details</h2>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h3 style="color: #3b82f6; margin-top: 0;">Contact Information</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555; width: 30%;">Name:</td>
                  <td style="padding: 8px 0; color: #333;">${query.fullName}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Email:</td>
                  <td style="padding: 8px 0; color: #333;">${query.email}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Phone:</td>
                  <td style="padding: 8px 0; color: #333;">${query.phone || 'Not provided'}</td>
                </tr>
              </table>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h3 style="color: #3b82f6; margin-top: 0;">Message Content</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555; width: 30%;">Subject:</td>
                  <td style="padding: 8px 0; color: #333;">${query.subject}</td>
                </tr>
                ${query.courseName ? `
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Related Course:</td>
                  <td style="padding: 8px 0; color: #333;">${query.courseName}</td>
                </tr>
                ` : ''}
                ${query.grcServiceName ? `
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Related Service:</td>
                  <td style="padding: 8px 0; color: #333;">${query.grcServiceName}</td>
                </tr>
                ` : ''}
              </table>
              <div style="margin-top: 20px; padding: 15px; background: #f1f5f9; border-radius: 6px; border-left: 4px solid #3b82f6;">
                <p style="margin: 0; font-weight: bold; color: #475569; margin-bottom: 10px;">Message:</p>
                <p style="margin: 0; color: #1e293b; line-height: 1.6; white-space: pre-wrap;">${query.question}</p>
              </div>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.ADMIN_URL || 'http://localhost:3001'}/queries" style="background: #3b82f6; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
                View Message in Admin Panel
              </a>
            </div>
          </div>
          
          <div style="background: #333; color: white; padding: 20px; text-align: center; font-size: 14px;">
            <p style="margin: 0;">© ${new Date().getFullYear()} Cyberatrix Solutions. All rights reserved.</p>
          </div>
        </div>
      `
    };
  },

  queryAutoReply: (query) => {
    return {
      subject: `We received your inquiry: ${query.subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #3b82f6 0%, #6366f1 100%); color: white; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px;">Thank you for contacting us</h1>
            <p style="margin: 10px 0 0 0; font-size: 16px;">CyberAtrix</p>
          </div>
          <div style="padding: 30px; background: #f8f9fa;">
            <h2 style="color: #333; margin-top: 0;">Hello ${query.fullName},</h2>
            <p style="color: #555; line-height: 1.6;">We have successfully received your inquiry regarding <strong>"${query.subject}"</strong>. Our team is currently reviewing your request and will get back to you within 24-48 hours.</p>
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h3 style="color: #3b82f6; margin-top: 0;">Your Inquiry Summary</h3>
              <p style="margin: 0; color: #1e293b; line-height: 1.6; white-space: pre-wrap;">${query.question}</p>
            </div>
            <p style="color: #555; line-height: 1.6;">If you have any urgent matters, please reply directly to this email.</p>
            <p style="color: #555; line-height: 1.6;">Best regards,<br>The Cyberatrix Team</p>
          </div>
          <div style="background: #333; color: white; padding: 20px; text-align: center; font-size: 14px;">
            <p style="margin: 0;">© ${new Date().getFullYear()} Cyberatrix Solutions. All rights reserved.</p>
          </div>
        </div>
      `
    };
  }
};

// Send email function
const sendEmail = async (to, subject, html, replyTo = null, fromName = null) => {
  try {
    const transporter = createTransporter();
    const user = (process.env.EMAIL_USER || 'CyberAtrix1@gmail.com').trim();

    const mailOptions = {
      from: fromName ? `"${fromName}" <${user}>` : `"CyberAtrix" <${user}>`,
      to: to,
      subject: subject,
      html: html
    };

    if (replyTo) {
      mailOptions.replyTo = replyTo;
    }

    const result = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, error: error.message };
  }
};

// Send enrollment confirmation email
const sendEnrollmentConfirmation = async (enrollment) => {
  const template = emailTemplates.enrollmentConfirmation(enrollment);
  return await sendEmail(enrollment.email, template.subject, template.html);
};

// Send admin notification email
const sendAdminNotification = async (enrollment) => {
  const template = emailTemplates.adminNotification(enrollment);
  const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_USER || 'CyberAtrix1@gmail.com';
  return await sendEmail(adminEmail, template.subject, template.html, enrollment.email, enrollment.fullName);
};

// Send admin reply email
const sendAdminReply = async (enrollment, replyMessage, adminName) => {
  const template = emailTemplates.adminReply(enrollment, replyMessage, adminName);
  return await sendEmail(enrollment.email, template.subject, template.html);
};

// Send rejection email
const sendRejectionEmail = async (enrollment) => {
  const serviceName = enrollment.courseName || enrollment.grcServiceName || enrollment.solutionName;
  const serviceType = enrollment.courseName ? 'course' : enrollment.grcServiceName ? 'GRC service' : 'solution';

  const subject = `Application Rejected - ${serviceName}`;
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 8px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h1 style="color: #dc3545;">Enrollment Application Rejected</h1>
      </div>
      <p>Dear ${enrollment.fullName},</p>
      <p>Thank you for your interest in our ${serviceType}. After careful review, we regret to inform you that your application for <strong>${serviceName}</strong> has not been approved at this time.</p>
      
      <div style="background-color: #f8f9fa; border-left: 4px solid #dc3545; padding: 15px; margin: 20px 0; border-radius: 4px;">
        <h3 style="color: #dc3545; margin-top: 0;">Application Details</h3>
        <ul style="list-style-type: none; padding: 0;">
          <li style="margin-bottom: 10px;"><strong>Application ID:</strong> ${enrollment.enrollmentId}</li>
          <li style="margin-bottom: 10px;"><strong>Service:</strong> ${serviceName}</li>
          <li style="margin-bottom: 10px;"><strong>Application Date:</strong> ${new Date(enrollment.enrollmentDate).toLocaleDateString()}</li>
          <li style="margin-bottom: 10px;"><strong>Status:</strong> <span style="color: #dc3545; font-weight: bold;">Rejected</span></li>
        </ul>
      </div>

      <div style="background-color: #e9ecef; padding: 15px; margin: 20px 0; border-radius: 4px;">
        <h3 style="color: #495057; margin-top: 0;">Why was my application rejected?</h3>
        <p>Applications may be rejected for various reasons including:</p>
        <ul>
          <li>Incomplete or inaccurate information provided</li>
          <li>Not meeting the required qualifications or prerequisites</li>
          <li>Limited availability or capacity constraints</li>
          <li>Specific requirements not being met for this particular ${serviceType}</li>
        </ul>
      </div>

      <div style="background-color: #d1ecf1; padding: 15px; margin: 20px 0; border-radius: 4px;">
        <h3 style="color: #0c5460; margin-top: 0;">What can I do next?</h3>
        <ul>
          <li><strong>Reapply:</strong> You may submit a new application after addressing any issues</li>
          <li><strong>Contact Us:</strong> Reach out to our team for specific feedback on your application</li>
          <li><strong>Explore Alternatives:</strong> Consider other courses or services that might be a better fit</li>
          <li><strong>Improve Qualifications:</strong> Work on meeting the required prerequisites and reapply later</li>
        </ul>
      </div>

      <p>We encourage you to review our other offerings and consider reapplying in the future. Our team is here to help you find the right learning path.</p>
      
      <p>If you have any questions about this decision or would like to discuss alternative options, please don't hesitate to contact us.</p>
      
      <p>Best regards,</p>
      <p>The Cyberatrix Solutions Team</p>
      
      <div style="text-align: center; margin-top: 20px; font-size: 0.8em; color: #777;">
        <p>&copy; ${new Date().getFullYear()} Cyberatrix Solutions. All rights reserved.</p>
      </div>
    </div>
  `;

  return await sendEmail(enrollment.email, subject, html);
};

// Send query notification email
const sendQueryNotification = async (query) => {
  const template = emailTemplates.queryNotification(query);
  const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_USER || 'CyberAtrix1@gmail.com';
  return await sendEmail(adminEmail, template.subject, template.html, query.email, query.fullName);
};

// Send query auto-reply email to user
const sendQueryAutoReply = async (query) => {
  const template = emailTemplates.queryAutoReply(query);
  return await sendEmail(query.email, template.subject, template.html);
};

module.exports = {
  sendEmail,
  sendEnrollmentConfirmation,
  sendAdminNotification,
  sendAdminReply,
  sendRejectionEmail,
  sendQueryNotification,
  sendQueryAutoReply
};
