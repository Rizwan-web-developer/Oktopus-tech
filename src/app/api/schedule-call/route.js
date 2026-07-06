import { NextResponse } from "next/server";
import { transporter } from '@/utils/nodemailer';
import { prisma } from "@/lib/prisma"; 

export async function POST(req) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, countryName, countryCode, meetingDate, meetingTime } = body;

    // 🗄️ SQL Insertion
    await prisma.callBooking.create({
      data: { firstName, lastName, email, phone, countryName, countryCode, meetingDate, meetingTime }
    });

    // 📩 Admin Email
    const adminMailOptions = {
      from: `"Oktopus Tech Bookings" <info@oktopus-tech.com>`,
      to: "info@oktopus-tech.com,techoktopus@gmail.com",
      subject: `🔥 New Call Booked: ${firstName} ${lastName}`,
      html: `<h3>New Call Booked for ${meetingDate} at ${meetingTime}</h3>`
    };
    await transporter.sendMail(adminMailOptions);

    // ✉️ User Email
    if (email) {
      const userMailOptions = {
        from: `"Oktopus Tech" <info@oktopus-tech.com>`,
        to: email,
        subject: "Your Discovery Call is Confirmed! 📅",
        html: `<h2>Hi ${firstName}, Your Call is Booked!</h2>`
      };
      await transporter.sendMail(userMailOptions);
    }

    return NextResponse.json({ message: "Call booked successfully!" }, { status: 200 });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ message: "Server Error", error: error.message }, { status: 500 });
  }
}