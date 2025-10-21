import nodemailer from "nodemailer"
  export const sentEmail=async({to,subject,text}:any)=>{
        const transporter=nodemailer.createTransport({
            host:"smtp.gmail.com",
            port:465,
            secure:true,
            auth:{
                user:process.env.EMAIL_USER,
                pass:process.env.EMAIL_PASS
            }
        })
       await transporter.sendMail({
            from: `sochail-app <${process.env.EMAIL_USER}>`,
            to:to,
            subject:subject,
            text:text
        })
    }

