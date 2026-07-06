"use client";

import React from "react";

const pricingData = [
  {
    service: "Basic Website Development",
    cost: "$1,000 − $6,000",
    desc: "A simple website with a few pages (e.g., 5-10 pages), basic design, and minimal functionality.",
    tag: "Startup Friendly"
  },
  {
    service: "Custom Website Development",
    cost: "$10,000 − $40,000",
    desc: "A more complex website with custom design, advanced features, and integrations (e.g., e-commerce, user accounts).",
    tag: "Most Popular"
  },
  {
    service: "E-Commerce Website",
    cost: "$5,000 − $100,000+",
    desc: "An online store with product listings, a shopping cart, a payment gateway, and inventory management.",
    tag: "Enterprise"
  },
  {
    service: "Responsive Design",
    cost: "$1,000 − $5,000",
    desc: "Ensuring the website is mobile-friendly and works across all devices flawlessly.",
    tag: "Essential"
  },
  {
    service: "Content Management System (CMS)",
    cost: "$3,000 − $20,000",
    desc: "Integration of a CMS like WordPress, Shopify, or modern Headless setups for easy updates.",
    tag: "Scalable"
  },
  {
    service: "SEO & Marketing Integration",
    cost: "$500 − $10,000",
    desc: "Basic SEO setup, keyword optimisation, and seamless integration with core marketing tools.",
    tag: "Growth Boost"
  },
  {
    service: "Maintenance & Support",
    cost: "$500 − $5,000/yr",
    desc: "Ongoing maintenance, security audits, dependency updates, and dedicated technical support.",
    tag: "Retention"
  },
  {
    service: "Additional Features",
    cost: "$500 − $1,000+",
    desc: "Costs for adding custom features like AI chatbots, advanced analytics, custom forums, or portals.",
    tag: "Add-on"
  }
];

export default function PricingChartSection() {
  const syneStyle = { fontFamily: "'Syne', sans-serif" };

  return (
    <section className="bg-black text-white py-20 px-6 font-sans select-none">
      
      {/* 📥 Direct Google Fonts Injection for Syne */}
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap" rel="stylesheet" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header Text */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs capitalize tracking-[0.3em] text-purple-500 font-medium block mb-3">
            Investment Roadmap
          </span>
          <h2 
            style={syneStyle} 
            className="text-3xl md:text-5xl font-bold leading-tight mb-6 capitalize font-syne"
          >
            Cost of Hiring a Web Development Company
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-7 font-light">
            Because we support businesses, we have introduced different tiers of packaging for web development costs. Wherever you are in your business journey, a team of highly skilled tech enthusiasts is right by your side.
          </p>
        </div>

        {/* Responsive Table Component Container */}
        <div className="w-full overflow-x-auto rounded-2xl border border-white/10 bg-neutral-950/50 backdrop-blur-md shadow-xl custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[700px]">
            
            {/* Table Head */}
            <thead>
              <tr className="border-b border-white/10 bg-neutral-900/80">
                <th 
                  style={syneStyle} 
                  className="p-5 text-sm font-bold tracking-wider text-purple-400 capitalize w-1/4 font-syne"
                >
                  Service Type
                </th>
                <th 
                  style={syneStyle} 
                  className="p-5 text-sm font-bold tracking-wider text-purple-400 capitalize w-1/4 font-syne"
                >
                  Average Cost Range
                </th>
                <th 
                  style={syneStyle} 
                  className="p-5 text-sm font-bold tracking-wider text-purple-400 capitalize w-2/4 font-syne"
                >
                  Description
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-white/5 font-sans">
              {pricingData.map((row, index) => (
                <tr 
                  key={index} 
                  className="hover:bg-white/[0.02] transition-colors duration-200 group"
                >
                  {/* Service Cell */}
                  <td className="p-5 align-middle">
                    <div className="flex flex-col gap-1.5">
                      <span 
                        style={syneStyle} 
                        className="text-base font-bold group-hover:text-purple-400 transition-colors capitalize font-syne"
                      >
                        {row.service}
                      </span>
                      <span className="inline-block text-[10px] capitalize tracking-wider text-gray-500 font-mono font-bold">
                        {row.tag}
                      </span>
                    </div>
                  </td>

                  {/* Cost Cell */}
                  <td className="p-5 align-middle font-mono font-bold text-base text-gray-200 whitespace-nowrap">
                    {row.cost}
                  </td>

                  {/* Description Cell */}
                  <td className="p-5 align-middle text-sm text-gray-400 leading-6 font-light">
                    {row.desc}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </section>
  );
}