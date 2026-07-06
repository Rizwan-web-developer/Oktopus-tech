import { NextResponse } from "next/server";
import { transporter } from '@/utils/nodemailer';
import { prisma } from "@/lib/prisma"; 

export async function POST(request) {
  try {
    const { name, company, phone, email, service, timeline, budget, details } = await request.json();

    // 🗄️ SQL Insertion
    await prisma.lead.create({
      data: { name, company, phone, email, service, timeline, budget, details }
    });

    // 📩 Admin Email
    const adminMailOptions = {
      from: `"Oktopus Tech Leads" <info@oktopus-tech.com>`,
      to: "info@oktopus-tech.com,techoktopus@gmail.com",
      subject: `🚨 New Lead: ${name} from ${company}`,
      html: `<h3>New Lead Received from ${name}</h3>`
    };
    await transporter.sendMail(adminMailOptions);

    // ✉️ User Email
    if (email) {
      const userMailOptions = {
        from: `"Oktopus Tech" <info@oktopus-tech.com>`,
        to: email,
        subject: "Form Submitted Successfully! 🎉",
        html: `<h2>Hello ${name}, Thank you!</h2>`
      };
      await transporter.sendMail(userMailOptions);
    }

    return NextResponse.json({ success: true, message: "Success" }, { status: 200 });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}