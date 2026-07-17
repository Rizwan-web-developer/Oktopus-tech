import { NextResponse } from "next/server";
import { transporter } from "@/utils/nodemailer";
import { prisma } from "@/lib/prisma";

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      firstName,
      lastName,
      email,
      phone,
      countryName,
      countryCode,
      meetingDate,
      meetingTime,
    } = body;

    await prisma.callBooking.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        countryName,
        countryCode,
        meetingDate,
        meetingTime,
      },
    });

    await transporter.sendMail({
      from: `"Oktopus Tech Bookings" <info@oktopus-tech.com>`,
      to: "info@oktopus-tech.com,techoktopus@gmail.com",
      subject: `New Call Booked: ${firstName} ${lastName}`,
      html: `<h3>New Discovery Call Booked</h3>
             <p><strong>Name:</strong> ${firstName} ${lastName}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Phone:</strong> ${phone}</p>
             <p><strong>Date:</strong> ${meetingDate}</p>
             <p><strong>Time:</strong> ${meetingTime}</p>`,
    });

    if (email) {
      await transporter.sendMail({
        from: `"Oktopus Tech" <info@oktopus-tech.com>`,
        to: email,
        subject: "Your Discovery Call is Confirmed!",
        html: `<h2>Hi ${firstName}, Your Call is Booked!</h2>
               <p><strong>Date:</strong> ${meetingDate}</p>
               <p><strong>Time:</strong> ${meetingTime}</p>
               <p>We look forward to speaking with you.</p>`,
      });
    }

    return NextResponse.json(
      { message: "Call booked successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { message: "Server Error", error: error.message },
      { status: 500 }
    );
  }
}
