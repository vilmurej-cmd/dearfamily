"use client";import Link from "next/link";
export default function HomePage(){return(<div className="min-h-screen bg-[#FFF7ED] px-6 py-8"><div className="max-w-md mx-auto text-center">
  <p className="text-6xl mb-6">👨‍👩‍👧‍👦</p>
  <h1 className="text-4xl font-black mb-4" style={{color:"#F97316"}}>DEAR FAMILY</h1>
  <p className="text-xl text-gray-500 mb-8">Stay close to the people who matter most.</p>
  <div className="space-y-4">
    <Link href="/family" className="big-btn justify-center" style={{backgroundColor:"#22C55E"}}>📞 Call or Message Family</Link>
    <Link href="/photos" className="big-btn justify-center" style={{backgroundColor:"#8B5CF6"}}>📷 Family Photos</Link>
    <Link href="/voice" className="big-btn justify-center" style={{backgroundColor:"#3B82F6"}}>🎤 Voice Messages</Link>
    <Link href="/today" className="big-btn justify-center" style={{backgroundColor:"#F97316"}}>📰 What&apos;s the Family Up To?</Link>
  </div>
  <p className="text-sm text-gray-300 mt-8">A <a href="https://vilmureventures.com" className="text-gray-400">Vilmure Ventures</a> App</p>
</div></div>);}
