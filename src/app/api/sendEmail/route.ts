import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  console.log("API вызван")
  try {
    const body = await req.json();
    console.log("Получены данные:", body);

    const { name, phone, message } = body;

    if (!name || !phone || !message) {
      return NextResponse.json({ ok: false, error: "Заполните все поля" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.timeweb.ru",
      port: 587,
      secure: false,
      auth: {
        user: process.env.TIMEWEB_USER,
        pass: process.env.TIMEWEB_PASS,
      },
    });

    const emailHtml = `
      <html>
        <head>
          <style>
            body {
                font-family: Arial, sans-serif;
                background-color: #f4f4f4;
                margin: 0;
                padding: 0;
                line-height: 1.6;
            }
            .email-container {
                max-width: 600px;
                margin: 20px auto;
                background-color: #ffffff;
                border-radius: 10px;
                overflow: hidden;
                box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
            }
            .header {
                background-color: #08734F;
                color: #ffffff;
                text-align: center;
                padding: 20px;
            }
            .header h1 {
                margin: 0;
                font-size: 24px;
                font-weight: bold;
            }
            .content {
                padding: 20px;
                color: #333333;
            }
            .content p {
                font-size: 16px;
                margin: 10px 0;
            }
            .content b {
                color: #08734F;
                font-weight: bold;
            }
          </style>
        </head>
        <body>
          <div class="email-container">
            <div class="header">
                <h1>Заявка с сайта</h1>
            </div>
            <div class="content">
                <p><b>Имя:</b> ${name}</p>
                <p><b>Телефон:</b> ${phone}</p>
                <p><b>Сообщение:</b> ${message}</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const emailResponse = await transporter.sendMail({
      from: process.env.TIMEWEB_USER,
      to: process.env.TIMEWEB_RECEIVER,
      subject: "Заявка с сайта",
      html: emailHtml,
    });

    if (emailResponse.messageId) {
      return NextResponse.json({ ok: true });
    } else {
      return NextResponse.json({ ok: false, error: "Ошибка отправки" }, { status: 500 });
    }
  } catch (error) {
    console.error("Ошибка при отправке письма:", error);
    return NextResponse.json({ ok: false, error: "Внутренняя ошибка сервера" }, { status: 500 });
  }
}
