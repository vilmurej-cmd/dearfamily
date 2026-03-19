"use client";import Link from "next/link";
export default function AboutPage(){return(<div className="min-h-screen bg-[#FFF7ED] px-6 py-8"><div className="max-w-md mx-auto text-center">
  <Link href="/" className="big-btn justify-center mb-6" style={{backgroundColor:"#64748B",fontSize:"1.25rem",minHeight:"60px"}}>← Go Back</Link>
  <h1 className="text-3xl font-black mb-4" style={{color:"#F97316"}}>DEAR FAMILY</h1>
  <p className="text-xl text-gray-500">Stay close to the people who matter most. One-tap calls, shared photos, voice messages.</p>
  <p className="text-lg text-gray-300 mt-6">Built by <a href="https://vilmureventures.com" className="underline">Vilmure Ventures</a></p>
</div></div>);}
