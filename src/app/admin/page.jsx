import React from 'react';
import BlogForm from '@/components/BlogForm'; // Sahi component import kiya

export default function AdminPage() {
  return (
    <div className="bg-[#06020a] min-h-screen py-10 flex items-center justify-center">
      <div className="w-full">
        {/* Form render ho raha hai */}
        <BlogForm /> 
      </div>
    </div>
  );
}