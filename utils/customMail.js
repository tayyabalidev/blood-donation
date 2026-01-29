const nodemailer = require('nodemailer');


const sendMail = async (sendTo, messagePlain, messageHtml) => {
    nodemailer.createTestAccount((err, account) => {
        if (err) {
            console.error('Failed to create a testing account. ' + err.message);
            return process.exit(1);
        }
        // Create a SMTP transporter object
        const transporter = nodemailer.createTransport({
            host: 'smtp.ethereal.email',
            port: 587,
            auth: {
                user: 'karlee83@ethereal.email',
                pass: 'PqQje2cJdKcaRECcxE'
            }
        });

        // Message object
        let message = {
            from: 'blooddonation@gmail.com',
            to: sendTo,
            subject: 'Send Mail using ethereal',
            text: messagePlain,
            html: messageHtml
        };

        transporter.sendMail(message, (err, info) => {
            if (err) {
                console.log('Error occurred. ' + err.message);
                return process.exit(1);
            }
        });
    });
}

module.exports = {
    sendMail
}