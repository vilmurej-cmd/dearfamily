"use client";import Link from "next/link";
export default function PhotosPage(){return(<div className="min-h-screen bg-[#FFF7ED] px-6 py-8"><div className="max-w-md mx-auto">
  <Link href="/" className="big-btn justify-center mb-6" style={{backgroundColor:"#64748B",fontSize:"1.25rem",minHeight:"60px"}}>← Go Back</Link>
  <h1 className="text-3xl font-black mb-6 text-center">Family Photos</h1>
  <div className="bg-white rounded-2xl p-8 text-center" style={{borderWidth:3,borderColor:"#E5E7EB"}}><p className="text-5xl mb-4">📷</p><p className="text-xl text-gray-500">When your family shares photos, they&apos;ll appear here.</p><p className="text-lg text-gray-400 mt-4">Ask your children to send photos!</p></div>
</div></div>);}
