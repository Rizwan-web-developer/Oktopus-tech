import { NextResponse } from "next/server";
import { transporter } from '@/utils/nodemailer';
import { prisma } from "@/lib/prisma"; 

export async function POST(req) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, countryName, countryCode, mainService, subService } = body;

    // 🗄️ SQL Insertion (String lagte hi automatic chal parega)
    await prisma.project.create({
      data: { firstName, lastName, email, phone, countryName, countryCode, mainService, subService }
    });

    // 📩 Admin Email
    const adminMailOptions = {
      from: `"Oktopus Tech Inbound" <info@oktopus-tech.com>`,
      to: "info@oktopus-tech.com,techoktopus@gmail.com",
      subject: `🚨 New Project Inbound: ${mainService}`,
      html: `<h3>New Project Scope Submitted by ${firstName} ${lastName}</h3>`
    };
    await transporter.sendMail(adminMailOptions);

    // ✉️ User Email
    if (email) {
      const userMailOptions = {
        from: `"Oktopus Tech" <info@oktopus-tech.com>`,
        to: email,
        subject: "We've Received Your Project Requirements! 🎉",
        html: `<h3>Hi ${firstName}, we got your request!</h3>`
      };
      await transporter.sendMail(userMailOptions);
    }

    return NextResponse.json({ message: "Success" }, { status: 200 });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ message: "Server Error", error: error.message }, { status: 500 });
  }
}