const nodemailer = require('nodemailer');

exports.handler = async (event, context) => {
    // Only allow POST requests
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    try {
        const { to, subject, html, text } = JSON.parse(event.body);

        // Configure Transporter with Environment Variables
        // These will be set in the Netlify Dashboard
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT,
            secure: false, // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            },
            tls: {
                ciphers: 'SSLv3' // Sometimes needed for older SMTP
            }
        });

        const mailOptions = {
            from: `"Laser Gulf Service" <${process.env.SMTP_USER}>`,
            to: to,
            cc: 'lasergulf.social@gmail.com', // Archive copy
            subject: subject || 'PPM Report',
            text: text,
            html: html
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Message sent: %s', info.messageId);

        return {
            statusCode: 200,
            body: JSON.stringify({ message: 'Email sent successfully!', messageId: info.messageId })
        };

    } catch (error) {
        console.error('Error sending email:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error.message })
        };
    }
};
