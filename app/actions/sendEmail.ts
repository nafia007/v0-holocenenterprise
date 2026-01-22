'use server'

import sendMail from '@sendgrid/mail'

sendMail.setApiKey(process.env.SENDGRID_API_KEY as string)

export async function sendContactEmail(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const message = formData.get('message') as string

  const content = {
    to: 'info@holocenefilms.xyz',
    from: 'noreply@holocenefilms.xyz',
    subject: `New contact form submission from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
    html: `<p><strong>Name:</strong> ${name}</p>
           <p><strong>Email:</strong> ${email}</p>
           <p><strong>Message:</strong> ${message}</p>`
  }

  try {
    await sendMail.send(content)
    return { success: true, message: 'Email sent successfully' }
  } catch (error) {
    console.error('Error sending email:', error)
    return { success: false, message: 'Failed to send email' }
  }
}
