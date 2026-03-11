"use client"

import { useState } from "react"

export default function Dashboard() {

 const [review, setReview] = useState("")
 const [reply, setReply] = useState("")

 async function generateReply() {

  const res = await fetch("/api/ai-reply",{
   method:"POST",
   body: JSON.stringify({review})
  })

  const data = await res.json()

  setReply(data.reply)
 }

 return (

  <div className="p-10">

   <h1 className="text-2xl">AI Review Reply</h1>

   <textarea
    className="border p-2 w-full"
    onChange={e=>setReview(e.target.value)}
   />

   <button
    onClick={generateReply}
    className="bg-black text-white p-2 mt-2"
   >
    Generate reply
   </button>

   <p className="mt-4">{reply}</p>

  </div>
 )
}