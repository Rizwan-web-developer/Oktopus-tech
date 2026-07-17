import { NextResponse } from "next/server";
import { transporter } from "@/utils/nodemailer";
import { prisma } from "@/lib/prisma";

export async function POST(request) {
  try {
    const { name, company, phone, email, service, timeline, budget, details } =
      await request.json();

    await prisma.lead.create({
      data: { name, company, phone, email, service, timeline, budget, details },
    });

    await transporter.sendMail({
      from: `"Oktopus Tech Leads" <info@oktopus-tech.com>`,
      to: "info@oktopus-tech.com,techoktopus@gmail.com",
      subject: `New Lead: ${name} from ${company}`,
      html: `<h3>New Lead Received</h3>
             <p><strong>Name:</strong> ${name}</p>
             <p><strong>Company:</strong> ${company}</p>
             <p><strong>Phone:</strong> ${phone}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Service:</strong> ${service}</p>
             <p><strong>Timeline:</strong> ${timeline}</p>
             <p><strong>Budget:</strong> ${budget}</p>
             <p><strong>Details:</strong> ${details}</p>`,
    });

    if (email) {
      await transporter.sendMail({
        from: `"Oktopus Tech" <info@oktopus-tech.com>`,
        to: email,
        subject: "Form Submitted Successfully!",
        html: `<h2>Hello ${name}, Thank you!</h2>
               <p>We have received your inquiry and will get back to you shortly.</p>`,
      });
    }

    return NextResponse.json(
      { success: true, message: "Lead submitted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
