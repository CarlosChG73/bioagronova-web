import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';

export const prerender = false;

function escapeHtml(value: string) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const emailUser = import.meta.env.EMAIL_USER;
    const emailPass = import.meta.env.EMAIL_PASS;
    const emailTo = import.meta.env.EMAIL_TO;

    if (!emailUser || !emailPass || !emailTo) {
      return new Response(
        JSON.stringify({
          success: false,
          message: 'El servidor no tiene configurado el envío de correo.',
        }),
        {
          status: 500,
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );
    }

    const formData = await request.formData();

    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const company = String(formData.get('company') || '').trim();

    if (company) {
      return new Response(
        JSON.stringify({
          success: true,
          message: 'Mensaje recibido.',
        }),
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );
    }

    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({
          success: false,
          message: 'Por favor completa nombre, correo y mensaje.',
        }),
        {
          status: 400,
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({
          success: false,
          message: 'El correo no tiene un formato válido.',
        }),
        {
          status: 400,
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replaceAll('\n', '<br />');

    await transporter.sendMail({
      from: `"Bioagronova" <${emailUser}>`,
      to: emailTo,
      replyTo: email,
      subject: `Nuevo mensaje de Bioagronova - ${name}`,
      text: `
Nombre: ${name}
Correo: ${email}

Mensaje:
${message}
      `,
      html: `
        <div style="font-family: Arial, sans-serif; color: #1f2f1d; line-height: 1.6;">
          <h2>Nuevo mensaje desde el sitio web de Bioagronova</h2>

          <p><strong>Nombre:</strong> ${safeName}</p>
          <p><strong>Correo:</strong> ${safeEmail}</p>

          <hr style="border: none; border-top: 1px solid #c5d5aa; margin: 24px 0;" />

          <p><strong>Mensaje:</strong></p>
          <p>${safeMessage}</p>
        </div>
      `,
    });

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Mensaje enviado correctamente.',
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );
  } catch (error) {
    console.error('Error al enviar el formulario:', error);

    return new Response(
      JSON.stringify({
        success: false,
        message: 'No se pudo enviar el mensaje. Intenta nuevamente.',
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );
  }
};