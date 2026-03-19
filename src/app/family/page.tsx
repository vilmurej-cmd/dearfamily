"use client";import Link from "next/link";import { getFamily } from "@/lib/store";
export default function FamilyPage(){const family=getFamily();
  return(<div className="min-h-screen bg-[#FFF7ED] px-6 py-8"><div className="max-w-md mx-auto">
    <Link href="/" className="big-btn justify-center mb-6" style={{backgroundColor:"#64748B",fontSize:"1.25rem",minHeight:"60px"}}>← Go Back</Link>
    <h1 className="text-3xl font-black mb-6 text-center">My Family</h1>
    <div className="space-y-4">{family.map(f=>(<div key={f.name} className="bg-white rounded-2xl p-6 flex items-center gap-4" style={{borderWidth:3,borderColor:f.color+"40"}}>
      <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black text-white" style={{backgroundColor:f.color}}>{f.name.charAt(0)}</div>
      <div className="flex-1"><p className="text-2xl font-black">{f.name}</p><p className="text-lg text-gray-500">{f.relationship}</p></div>
      <a href={`tel:${f.phone}`} className="w-16 h-16 rounded-full flex items-center justify-center text-2xl" style={{backgroundColor:"#22C55E"}}>📞</a>
    </div>))}</div>
  </div></div>);}
