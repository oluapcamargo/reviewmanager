import OpenAI from "openai"

const openai = new OpenAI({
 apiKey: process.env.OPENAI_API_KEY
})

export async function POST(req) {

 const { review } = await req.json()

 const completion = await openai.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [
   {
    role: "system",
    content: "You are a business owner responding politely to customer reviews"
   },
   {
    role: "user",
    content: review
   }
  ]
 })

 return Response.json({
  reply: completion.choices[0].message.content
 })
}