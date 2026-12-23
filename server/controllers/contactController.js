const {sendContactEmail} = require("../services/emailService");

const submitContact = async (req, res) => {
    const { name, email, message } = req.body;
    if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
        return res.status(400).json({
            status: false,
            message: "Filed inputs are wrong"
        });
    }
    if (!name.trim() || !email.trim() || !message.trim()) {
        return res.status(400).json({
            status: true,
            message: "Missing required fields"
        });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        return res.status(400).json({
            status: false,
            message: "Invalid email address"
        });
    }
   
    try{
        await sendContactEmail(name.trim(), email.trim(), message.trim());
        return res.status(200).json({
            status: true,
            message: "Email Sent successfully",
            name: name,
            email: email
        });
    }
    catch(error){
        return res.status(400).json({
            status: false,
            message: "Error occurred"
        });
    }
}
module.exports = { submitContact }