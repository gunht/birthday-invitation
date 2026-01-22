'use server'

import nodemailer from 'nodemailer'

export async function submitRsvp(formData: FormData) {
  const name = formData.get('name') as string
  const phone = formData.get('phone') as string
  const guests = formData.get('guests') as string
  const message = formData.get('message') as string

  // Validate environment variables
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error('Missing email configuration')
    return { success: false, message: 'Server email configuration error. Please contact admin.' }
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'htt.tung.99@gmail.com',
      subject: `[RSVP] Xác nhận tham dự sinh nhật Miến từ ${name}`,
      html: `
        <h2>Thông tin xác nhận tham dự:</h2>
        <p><strong>Họ và tên:</strong> ${name}</p>
        <p><strong>Số điện thoại:</strong> ${phone}</p>
        <p><strong>Số lượng khách:</strong> ${guests}</p>
        <p><strong>Lời nhắn:</strong></p>
        <p>${message || 'Không có lời nhắn'}</p>
      `,
    }

    await transporter.sendMail(mailOptions)
    return { success: true, message: 'Gửi xác nhận thành công!' }
  } catch (error) {
    console.error('Error sending email:', error)
    return { success: false, message: 'Có lỗi xảy ra khi gửi email. Vui lòng thử lại sau.' }
  }
}
