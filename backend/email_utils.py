import os
import aiosmtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import logging

logger = logging.getLogger(__name__)

async def send_contact_email(name: str, email: str, phone: str, message: str):
    """
    Send contact form submission via email
    """
    try:
        # Email configuration from environment variables
        smtp_host = os.getenv('SMTP_HOST', 'smtp.gmail.com')
        smtp_port = int(os.getenv('SMTP_PORT', 587))
        smtp_user = os.getenv('SMTP_USER')
        smtp_password = os.getenv('SMTP_PASSWORD')
        email_from = os.getenv('EMAIL_FROM')
        email_to = os.getenv('EMAIL_TO')

        # Create message
        msg = MIMEMultipart('alternative')
        msg['Subject'] = f'New Contact Form Submission from {name}'
        msg['From'] = email_from
        msg['To'] = email_to
        msg['Reply-To'] = email

        # Create HTML email body
        html_body = f"""
        <html>
            <head>
                <style>
                    body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                    .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                    .header {{ background: #000; color: #b6ff28; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }}
                    .content {{ background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }}
                    .field {{ margin-bottom: 20px; }}
                    .label {{ font-weight: bold; color: #000; margin-bottom: 5px; }}
                    .value {{ color: #555; padding: 10px; background: white; border-left: 3px solid #b6ff28; }}
                    .footer {{ text-align: center; margin-top: 30px; color: #999; font-size: 12px; }}
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h2>Berlyn Creations - New Contact Form Submission</h2>
                    </div>
                    <div class="content">
                        <div class="field">
                            <div class="label">Name:</div>
                            <div class="value">{name}</div>
                        </div>
                        <div class="field">
                            <div class="label">Email:</div>
                            <div class="value">{email}</div>
                        </div>
                        <div class="field">
                            <div class="label">Phone:</div>
                            <div class="value">{phone if phone else 'Not provided'}</div>
                        </div>
                        <div class="field">
                            <div class="label">Message:</div>
                            <div class="value">{message}</div>
                        </div>
                    </div>
                    <div class="footer">
                        <p>This email was sent from the Berlyn Creations contact form.</p>
                    </div>
                </div>
            </body>
        </html>
        """

        # Create plain text version
        text_body = f"""
        New Contact Form Submission - Berlyn Creations
        
        Name: {name}
        Email: {email}
        Phone: {phone if phone else 'Not provided'}
        
        Message:
        {message}
        
        ---
        This email was sent from the Berlyn Creations contact form.
        """

        # Attach both versions
        part1 = MIMEText(text_body, 'plain')
        part2 = MIMEText(html_body, 'html')
        msg.attach(part1)
        msg.attach(part2)

        # Send email
        await aiosmtplib.send(
            msg,
            hostname=smtp_host,
            port=smtp_port,
            username=smtp_user,
            password=smtp_password,
            start_tls=True
        )

        logger.info(f"Email sent successfully to {email_to} from contact form submission by {name}")
        return True

    except Exception as e:
        logger.error(f"Failed to send email: {str(e)}")
        raise Exception(f"Email sending failed: {str(e)}")
