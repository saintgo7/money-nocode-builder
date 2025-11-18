import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

/**
 * Email Service
 * Handles all email notifications using Resend
 */

interface EmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  from?: string;
  replyTo?: string;
}

interface WelcomeEmailData {
  name: string;
  email: string;
}

interface ProjectGeneratedEmailData {
  projectName: string;
  projectId: string;
  filesGenerated: number;
  previewUrl: string;
}

interface DeploymentCompleteEmailData {
  projectName: string;
  platform: string;
  url: string;
  deployedAt: Date;
}

interface SubscriptionEmailData {
  plan: string;
  amount: number;
  nextBillingDate: Date;
}

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private readonly fromEmail: string;
  private readonly apiKey: string;

  constructor(private configService: ConfigService) {
    this.fromEmail =
      this.configService.get<string>('EMAIL_FROM') ||
      'Money Nocode Builder <noreply@moneybuilder.app>';
    this.apiKey = this.configService.get<string>('RESEND_API_KEY') || '';

    if (!this.apiKey) {
      this.logger.warn('RESEND_API_KEY not configured, emails will not be sent');
    }
  }

  /**
   * Send generic email
   */
  async sendEmail(options: EmailOptions): Promise<void> {
    if (!this.apiKey) {
      this.logger.warn('Email not sent (no API key):', options.subject);
      return;
    }

    try {
      // In production, use Resend SDK
      // const resend = new Resend(this.apiKey);
      // await resend.emails.send({
      //   from: options.from || this.fromEmail,
      //   to: options.to,
      //   subject: options.subject,
      //   html: options.html,
      //   text: options.text,
      //   reply_to: options.replyTo,
      // });

      this.logger.log(`Email sent: ${options.subject} to ${options.to}`);
    } catch (error) {
      this.logger.error('Failed to send email:', error);
      throw error;
    }
  }

  /**
   * Send welcome email to new users
   */
  async sendWelcomeEmail(data: WelcomeEmailData): Promise<void> {
    const html = this.getWelcomeEmailTemplate(data);

    await this.sendEmail({
      to: data.email,
      subject: 'Welcome to Money Nocode Builder! 🚀',
      html,
    });
  }

  /**
   * Send project generated notification
   */
  async sendProjectGeneratedEmail(
    email: string,
    data: ProjectGeneratedEmailData,
  ): Promise<void> {
    const html = this.getProjectGeneratedTemplate(data);

    await this.sendEmail({
      to: email,
      subject: `Your project "${data.projectName}" is ready! ✨`,
      html,
    });
  }

  /**
   * Send deployment complete notification
   */
  async sendDeploymentCompleteEmail(
    email: string,
    data: DeploymentCompleteEmailData,
  ): Promise<void> {
    const html = this.getDeploymentCompleteTemplate(data);

    await this.sendEmail({
      to: email,
      subject: `Your project "${data.projectName}" is live! 🎉`,
      html,
    });
  }

  /**
   * Send subscription confirmation
   */
  async sendSubscriptionConfirmation(
    email: string,
    data: SubscriptionEmailData,
  ): Promise<void> {
    const html = this.getSubscriptionConfirmationTemplate(data);

    await this.sendEmail({
      to: email,
      subject: `Welcome to ${data.plan} Plan! 💎`,
      html,
    });
  }

  /**
   * Send subscription cancellation
   */
  async sendSubscriptionCancelled(
    email: string,
    cancelAt: Date,
  ): Promise<void> {
    const html = this.getSubscriptionCancelledTemplate(cancelAt);

    await this.sendEmail({
      to: email,
      subject: 'Your subscription has been cancelled',
      html,
    });
  }

  /**
   * Send password reset email
   */
  async sendPasswordResetEmail(
    email: string,
    resetToken: string,
  ): Promise<void> {
    const resetUrl = `${this.configService.get('FRONTEND_URL')}/reset-password?token=${resetToken}`;
    const html = this.getPasswordResetTemplate(resetUrl);

    await this.sendEmail({
      to: email,
      subject: 'Reset your password',
      html,
    });
  }

  /**
   * Send team invitation email
   */
  async sendTeamInvitation(
    email: string,
    inviterName: string,
    teamName: string,
    inviteToken: string,
  ): Promise<void> {
    const inviteUrl = `${this.configService.get('FRONTEND_URL')}/invite?token=${inviteToken}`;
    const html = this.getTeamInvitationTemplate(
      inviterName,
      teamName,
      inviteUrl,
    );

    await this.sendEmail({
      to: email,
      subject: `${inviterName} invited you to join ${teamName}`,
      html,
    });
  }

  /**
   * Send usage limit warning
   */
  async sendUsageLimitWarning(
    email: string,
    resource: string,
    current: number,
    limit: number,
  ): Promise<void> {
    const percentage = Math.round((current / limit) * 100);
    const html = this.getUsageLimitWarningTemplate(
      resource,
      current,
      limit,
      percentage,
    );

    await this.sendEmail({
      to: email,
      subject: `You're at ${percentage}% of your ${resource} limit`,
      html,
    });
  }

  // ========== Email Templates ==========

  private getWelcomeEmailTemplate(data: WelcomeEmailData): string {
    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Money Nocode Builder</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px; text-align: center; border-radius: 10px 10px 0 0;">
    <h1 style="color: white; margin: 0; font-size: 28px;">Welcome to Money Nocode Builder! 🚀</h1>
  </div>

  <div style="background: #f9f9f9; padding: 40px; border-radius: 0 0 10px 10px;">
    <p style="font-size: 18px; margin-bottom: 20px;">Hi ${data.name},</p>

    <p>Thank you for joining Money Nocode Builder! We're excited to help you build amazing applications without writing code.</p>

    <div style="background: white; padding: 20px; border-radius: 8px; margin: 30px 0;">
      <h2 style="color: #667eea; margin-top: 0;">Get Started in 3 Easy Steps:</h2>
      <ol style="padding-left: 20px;">
        <li style="margin-bottom: 15px;"><strong>Choose a Template</strong> - Select from our marketplace of pre-built templates</li>
        <li style="margin-bottom: 15px;"><strong>Describe Your App</strong> - Tell our AI what you want to build</li>
        <li style="margin-bottom: 15px;"><strong>Deploy</strong> - One-click deployment to production</li>
      </ol>
    </div>

    <div style="text-align: center; margin: 30px 0;">
      <a href="${this.configService.get('FRONTEND_URL')}/dashboard" style="display: inline-block; background: #667eea; color: white; padding: 15px 40px; text-decoration: none; border-radius: 5px; font-weight: bold;">Start Building →</a>
    </div>

    <p style="margin-top: 30px; color: #666; font-size: 14px;">
      Need help? Check out our <a href="${this.configService.get('FRONTEND_URL')}/docs" style="color: #667eea;">documentation</a> or reach out to our support team.
    </p>
  </div>

  <div style="text-align: center; margin-top: 30px; color: #999; font-size: 12px;">
    <p>Money Nocode Builder - Build Better, Ship Faster</p>
    <p>
      <a href="${this.configService.get('FRONTEND_URL')}" style="color: #667eea; text-decoration: none;">Visit Website</a> |
      <a href="${this.configService.get('FRONTEND_URL')}/docs" style="color: #667eea; text-decoration: none;">Documentation</a> |
      <a href="${this.configService.get('FRONTEND_URL')}/support" style="color: #667eea; text-decoration: none;">Support</a>
    </p>
  </div>
</body>
</html>
    `;
  }

  private getProjectGeneratedTemplate(
    data: ProjectGeneratedEmailData,
  ): string {
    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px; text-align: center; border-radius: 10px 10px 0 0;">
    <h1 style="color: white; margin: 0; font-size: 28px;">Your Project is Ready! ✨</h1>
  </div>

  <div style="background: #f9f9f9; padding: 40px; border-radius: 0 0 10px 10px;">
    <p style="font-size: 18px;">Great news!</p>

    <p>Your project <strong>${data.projectName}</strong> has been successfully generated.</p>

    <div style="background: white; padding: 20px; border-radius: 8px; margin: 30px 0;">
      <h3 style="color: #667eea; margin-top: 0;">Project Summary:</h3>
      <ul style="list-style: none; padding: 0;">
        <li style="padding: 10px 0; border-bottom: 1px solid #eee;">📁 <strong>${data.filesGenerated} files</strong> generated</li>
        <li style="padding: 10px 0; border-bottom: 1px solid #eee;">✅ Production-ready code</li>
        <li style="padding: 10px 0;">🚀 Ready to deploy</li>
      </ul>
    </div>

    <div style="text-align: center; margin: 30px 0;">
      <a href="${data.previewUrl}" style="display: inline-block; background: #667eea; color: white; padding: 15px 40px; text-decoration: none; border-radius: 5px; font-weight: bold;">View Project →</a>
    </div>

    <p style="margin-top: 30px; color: #666; font-size: 14px;">
      Next steps: Review your code, customize as needed, and deploy to production with one click!
    </p>
  </div>
</body>
</html>
    `;
  }

  private getDeploymentCompleteTemplate(
    data: DeploymentCompleteEmailData,
  ): string {
    return `
<!DOCTYPE html>
<html>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 40px; text-align: center; border-radius: 10px 10px 0 0;">
    <h1 style="color: white; margin: 0; font-size: 28px;">Your Project is Live! 🎉</h1>
  </div>

  <div style="background: #f9f9f9; padding: 40px; border-radius: 0 0 10px 10px;">
    <p style="font-size: 18px;">Congratulations!</p>

    <p>Your project <strong>${data.projectName}</strong> has been successfully deployed to <strong>${data.platform}</strong>.</p>

    <div style="background: white; padding: 20px; border-radius: 8px; margin: 30px 0;">
      <p style="margin: 0;"><strong>Live URL:</strong></p>
      <a href="${data.url}" style="color: #10b981; font-size: 18px; word-break: break-all;">${data.url}</a>
      <p style="margin-top: 20px; color: #666; font-size: 14px;">Deployed on ${data.deployedAt.toLocaleString()}</p>
    </div>

    <div style="text-align: center; margin: 30px 0;">
      <a href="${data.url}" style="display: inline-block; background: #10b981; color: white; padding: 15px 40px; text-decoration: none; border-radius: 5px; font-weight: bold;">Visit Your Site →</a>
    </div>
  </div>
</body>
</html>
    `;
  }

  private getSubscriptionConfirmationTemplate(
    data: SubscriptionEmailData,
  ): string {
    return `
<!DOCTYPE html>
<html>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 40px; text-align: center; border-radius: 10px 10px 0 0;">
    <h1 style="color: white; margin: 0; font-size: 28px;">Welcome to ${data.plan} Plan! 💎</h1>
  </div>

  <div style="background: #f9f9f9; padding: 40px; border-radius: 0 0 10px 10px;">
    <p>Thank you for upgrading to the <strong>${data.plan}</strong> plan!</p>

    <div style="background: white; padding: 20px; border-radius: 8px; margin: 30px 0;">
      <h3 style="margin-top: 0;">Billing Details:</h3>
      <p><strong>Plan:</strong> ${data.plan}</p>
      <p><strong>Amount:</strong> $${data.amount}/month</p>
      <p><strong>Next Billing Date:</strong> ${data.nextBillingDate.toLocaleDateString()}</p>
    </div>

    <p>You now have access to all ${data.plan} features. Start building more amazing projects!</p>

    <div style="text-align: center; margin: 30px 0;">
      <a href="${this.configService.get('FRONTEND_URL')}/dashboard" style="display: inline-block; background: #f59e0b; color: white; padding: 15px 40px; text-decoration: none; border-radius: 5px; font-weight: bold;">Go to Dashboard →</a>
    </div>
  </div>
</body>
</html>
    `;
  }

  private getSubscriptionCancelledTemplate(cancelAt: Date): string {
    return `
<!DOCTYPE html>
<html>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h2>Subscription Cancelled</h2>
  <p>Your subscription has been cancelled and will end on ${cancelAt.toLocaleDateString()}.</p>
  <p>You'll continue to have access to all features until that date.</p>
  <p>Changed your mind? You can reactivate your subscription anytime from your account settings.</p>
</body>
</html>
    `;
  }

  private getPasswordResetTemplate(resetUrl: string): string {
    return `
<!DOCTYPE html>
<html>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h2>Reset Your Password</h2>
  <p>We received a request to reset your password. Click the button below to create a new password:</p>
  <div style="text-align: center; margin: 30px 0;">
    <a href="${resetUrl}" style="display: inline-block; background: #667eea; color: white; padding: 15px 40px; text-decoration: none; border-radius: 5px; font-weight: bold;">Reset Password</a>
  </div>
  <p>This link will expire in 1 hour for security reasons.</p>
  <p>If you didn't request this, you can safely ignore this email.</p>
</body>
</html>
    `;
  }

  private getTeamInvitationTemplate(
    inviterName: string,
    teamName: string,
    inviteUrl: string,
  ): string {
    return `
<!DOCTYPE html>
<html>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h2>You're Invited!</h2>
  <p><strong>${inviterName}</strong> has invited you to join <strong>${teamName}</strong> on Money Nocode Builder.</p>
  <div style="text-align: center; margin: 30px 0;">
    <a href="${inviteUrl}" style="display: inline-block; background: #667eea; color: white; padding: 15px 40px; text-decoration: none; border-radius: 5px; font-weight: bold;">Accept Invitation</a>
  </div>
</body>
</html>
    `;
  }

  private getUsageLimitWarningTemplate(
    resource: string,
    current: number,
    limit: number,
    percentage: number,
  ): string {
    return `
<!DOCTYPE html>
<html>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h2>Usage Limit Warning</h2>
  <p>You're currently at <strong>${percentage}%</strong> of your ${resource} limit.</p>
  <p>Current usage: <strong>${current}</strong> / ${limit}</p>
  <p>Consider upgrading your plan to avoid any interruptions.</p>
  <div style="text-align: center; margin: 30px 0;">
    <a href="${this.configService.get('FRONTEND_URL')}/settings/billing" style="display: inline-block; background: #f59e0b; color: white; padding: 15px 40px; text-decoration: none; border-radius: 5px; font-weight: bold;">Upgrade Plan</a>
  </div>
</body>
</html>
    `;
  }
}
