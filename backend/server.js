import express from 'express';
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import Stripe from 'stripe';
import userRoutes from './routes/userRoutes.js'
import productRoutes from './routes/productRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
dotenv.config()

const app = express()
const port = process.env.PORT || 5000
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)


// use routes
app.use(cors())
app.use(express.json())

// routes
app.use('/api/users', userRoutes)
app.use('/api/products', productRoutes)
app.use('/api/admin', adminRoutes)

app.post("/create-checkout-session", async (req, res) => {
  const { product, cartItems } = req.body;

  try {
    let line_items = [];

    if (cartItems && cartItems.length > 0) {
      // 🛒 حالة الـ Cart
      line_items = cartItems.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: item.title,
            images: [`https://furniro-backend-production.up.railway.app/${item.image}`],
            description: item.description,
          },
          unit_amount: item.price * 10,
        },
        quantity: item.quantity || 1,
      }));
    } else if (product) {
      // 🛍️ حالة المنتج الواحد
      line_items = [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: product.title,
              images: [`https://furniro-backend-production.up.railway.app/${product.image}`],
              description: product.description,
            },
            unit_amount: product.price * 10,
          },
          quantity: product.quantity || 1,
        },
      ];
    } else {
      return res.status(400).json({ error: "No product or cartItems provided" });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items,
      success_url: "http://localhost:5173/success",
      cancel_url: "http://localhost:5173/cancel",
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error("❌ Stripe error:", error);
    res.status(500).json({ error: error.message });
  }
});


// uploads
app.use("/uploads", express.static('uploads'))

// connect to mongoDb

mongoose.connect(process.env.MONGO_URI).then(() => {
    app.listen(port, () => {
        console.log("server is running")
    })
})

