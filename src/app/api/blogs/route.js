import { NextResponse } from 'next/server';
// import { prisma } from "@/lib/prisma"; // 👈 Real URL aane par un-comment karein

// 1. GET Request: Dummy data return karega taake frontend crash na ho
export async function GET() {
  try {
    // 👇 Temporary Mock Data Array
    const dummyBlogs = [
      {
        id: "1",
        title: "Oktopus Tech Agency Launched!",
        slug: "oktopus-tech-agency-launched",
        content: "This is a dummy blog content for testing your UI loop section.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500",
        createdAt: new Date().toISOString(),
        author: "Admin"
      },
      {
        id: "2",
        title: "How to Grow Your Business Online",
        slug: "how-to-grow-your-business-online",
        content: "Another temporary post to make sure the slider and grid look beautiful.",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500",
        createdAt: new Date().toISOString(),
        author: "Admin"
      }
    ];

    return NextResponse.json(dummyBlogs, { status: 200 }); 
  } catch (error) {
    return NextResponse.json({ message: "Error", error: error.message }, { status: 500 });
  }
}

// 2. POST Request: Bina DB ke dummy success response dega
export async function POST(request) {
  try {
    const body = await request.json();
    const { title, content, image } = body;

    if (!title || !content) {
      return NextResponse.json({ message: "Title aur Content zaroori hain!" }, { status: 400 });
    }

    // Success simulation
    return NextResponse.json({ 
      message: "Blog kamyabi se add ho gaya (Mock Mode)!", 
      blog: { title, content, image, author: "Admin" } 
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ message: "Error", error: error.message }, { status: 500 });
  }
}