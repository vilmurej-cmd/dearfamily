"use client";import Link from "next/link";
export default function TodayPage(){const d=new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});
  return(<div className="min-h-screen bg-[#FFF7ED] px-6 py-8"><div className="max-w-md mx-auto">
    <Link href="/" className="big-btn justify-center mb-6" style={{backgroundColor:"#64748B",fontSize:"1.25rem",minHeight:"60px"}}>← Go Back</Link>
    <h1 className="text-3xl font-black mb-6 text-center">Family Today</h1>
    <div className="bg-white rounded-2xl p-6 space-y-4" style={{borderWidth:3,borderColor:"#F9731640"}}>
      <p className="text-xl"><strong>{d}</strong></p>
      <p className="text-lg text-gray-600">☀️ It&apos;s a beautiful day to connect with family.</p>
      <p className="text-lg text-gray-600">💌 Sarah hasn&apos;t heard from you in a few days. Maybe send a quick message?</p>
      <p className="text-lg text-gray-600">📅 Mike&apos;s birthday is coming up next month!</p>
      <p className="text-lg text-gray-400 italic mt-4">When your family shares updates, they&apos;ll appear here.</p>
    </div>
  </div></div>);}
