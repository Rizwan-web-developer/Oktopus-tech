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
      mainService,
      subService,
    } = body;

    await prisma.project.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        countryName,
        countryCode,
        mainService,
        subService,
      },
    });

    await transporter.sendMail({
      from: `"Oktopus Tech Inbound" <info@oktopus-tech.com>`,
      to: "info@oktopus-tech.com,techoktopus@gmail.com",
      subject: `New Project Inbound: ${mainService}`,
      html: `<h3>New Project Scope Submitted</h3>
             <p><strong>Name:</strong> ${firstName} ${lastName}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Phone:</strong> ${phone}</p>
             <p><strong>Country:</strong> ${countryName}</p>
             <p><strong>Service:</strong> ${mainService} - ${subService}</p>`,
    });

    if (email) {
      await transporter.sendMail({
        from: `"Oktopus Tech" <info@oktopus-tech.com>`,
        to: email,
        subject: "We've Received Your Project Requirements!",
        html: `<h3>Hi ${firstName}, we got your request!</h3>
               <p>Our team will review your project scope and contact you within 24 hours.</p>`,
      });
    }

    return NextResponse.json({ message: "Success" }, { status: 200 });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { message: "Server Error", error: error.message },
      { status: 500 }
    );
  }
}
