"use client";import Link from "next/link";import { useState } from "react";import { addMessage, getMessages } from "@/lib/store";
export default function VoicePage(){
  const[msg,setMsg]=useState("");const[sent,setSent]=useState(false);const messages=getMessages();
  const send=()=>{if(!msg.trim())return;addMessage({from:"Me",text:msg,date:new Date().toISOString()});setMsg("");setSent(true);setTimeout(()=>setSent(false),3000)};
  return(<div className="min-h-screen bg-[#FFF7ED] px-6 py-8"><div className="max-w-md mx-auto">
    <Link href="/" className="big-btn justify-center mb-6" style={{backgroundColor:"#64748B",fontSize:"1.25rem",minHeight:"60px"}}>← Go Back</Link>
    <h1 className="text-3xl font-black mb-6 text-center">Voice Messages</h1>
    <textarea value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Type your message here..." rows={3} className="w-full px-6 py-4 rounded-2xl border-gray-200 text-xl focus:outline-none focus:border-[#3B82F6] resize-none bg-white" style={{borderWidth:3}}/>
    <button onClick={send} disabled={!msg.trim()} className="big-btn justify-center mt-4 disabled:opacity-30" style={{backgroundColor:"#3B82F6"}}>📨 Send Message</button>
    {sent&&<p className="text-center text-2xl font-black mt-4" style={{color:"#22C55E"}}>✅ Sent!</p>}
    {messages.length>0&&<div className="mt-6 space-y-3"><p className="text-lg font-bold text-gray-400">Recent Messages</p>{messages.slice(0,5).map((m,i)=>(<div key={i} className="bg-white rounded-xl p-4" style={{borderWidth:2,borderColor:"#E5E7EB"}}><p className="text-lg">{m.text}</p><p className="text-sm text-gray-400 mt-1">{new Date(m.date).toLocaleDateString()}</p></div>))}</div>}
  </div></div>);}
