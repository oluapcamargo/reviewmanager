import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export async function POST() {

 const session = await stripe.checkout.sessions.create({
  payment_method_types:["card"],
  mode:"subscription",
  line_items:[
   {
    price:process.env.STRIPE_PRICE_ID,
    quantity:1
   }
  ],
  success_url:"https://yourapp.com/dashboard",
  cancel_url:"https://yourapp.com"
 })

 return Response.json({url:session.url})
}