const Contact = require('../models/contactModel')
const nodemailer = require('nodemailer')

exports.sendMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body

    if (!name || !email || !message) {
      return res.status(400).json({
        message: "Name, email and message are required"
      })
    }

    //  Save in database
    const newMessage = new Contact({
      name,
      email,
      subject,
      message
    })

    await newMessage.save()

    //  Send email to your Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    })

    await transporter.sendMail({
      from: email,
      to: process.env.EMAIL_USER,
      subject: subject || `Portfolio Message from ${name}`,
      text: `
Name: ${name}
Email: ${email}
Message: ${message}
      `
    })

    res.status(200).json({
      message: "Message sent successfully"
    })

  } catch (err) {
    res.status(500).json({
      error: err.message
    })
  }
}
