"use client";
export interface FamilyMember{name:string;relationship:string;phone:string;color:string}
export function getFamily():FamilyMember[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem("df_family")||'[{"name":"Sarah","relationship":"Daughter","phone":"555-0101","color":"#EC4899"},{"name":"Mike","relationship":"Son","phone":"555-0102","color":"#3B82F6"},{"name":"Emma","relationship":"Granddaughter","phone":"555-0103","color":"#F59E0B"},{"name":"Jake","relationship":"Grandson","phone":"555-0104","color":"#22C55E"}]')}catch{return[]}}
export function getMessages():{from:string;text:string;date:string}[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem("df_msgs")||"[]")}catch{return[]}}
export function addMessage(m:{from:string;text:string;date:string}){if(typeof window==="undefined")return;const ms=getMessages();ms.unshift(m);localStorage.setItem("df_msgs",JSON.stringify(ms.slice(0,50)))}
