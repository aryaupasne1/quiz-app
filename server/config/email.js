const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "tpandey495@gmail.com",
        pass:" vcor abzd umuy vawc"
    },
});



async function sendMail(subject,text){
   await transporter.sendMail(
        {
            from: "tpandey495@gmail.com",
            to: "tarunkp43@gmail.com",
            subject: "Test message",
            text: "I hope this message gets delivered!",
        },
        (err, info) => {
            if (err) {
                console.error(err);
                return;
            }
            console.log(info.envelope);
            console.log(info.messageId);
        }
    )

}


sendMail();