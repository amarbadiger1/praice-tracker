"use client";

import axios from "axios";
import Script from "next/script";
const page = () => {
  const handlePayment = async () => {
    const res = await axios.post("/api/create-order");

    const order = await res.data;
    console.log(order);
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      order_id: order.id,

      name: "Price Tracker",
      description: "Premium Plan",

      image: "/logo.png",

      theme: {
        color: "#2563EB",
      },

      handler: function (response: any) {
        console.log(response);
      },
    };

    const razorpay = new (window as any).Razorpay(options);

    razorpay.open();
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h1 className="text-5xl font-bold text-center mb-3">
            Choose Your Plan
          </h1>
          <p className="text-gray-400 text-center mb-12">
            Start for free and upgrade anytime to unlock all premium features.
          </p>

          <div className="flex justify-center gap-6 flex-wrap">
            {/* Free Plan */}
            <div className="w-full max-w-sm bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 hover:border-gray-500 transition-all duration-300">
              <h2 className="text-2xl font-bold">Free</h2>
              <p className="text-gray-400 mt-2 text-sm">
                Perfect for getting started.
              </p>

              <div className="mt-6">
                <span className="text-4xl font-bold">₹0</span>
                <span className="text-gray-400 text-sm"> / forever</span>
              </div>

              <ul className="mt-6 space-y-3 text-gray-300 text-sm">
                <li>✅ Track up to 3 products</li>
                <li>✅ Price history</li>
                <li>✅ Email notifications</li>
                <li>✅ Basic dashboard</li>
              </ul>

              <button className="w-full mt-8 py-2.5 rounded-xl bg-gray-700 hover:bg-gray-600 transition font-semibold">
                Get Started
              </button>
            </div>

            {/* Premium Plan */}
            <div className="relative w-full max-w-sm bg-gradient-to-br from-blue-600/20 to-indigo-600/20 backdrop-blur-lg border-2 border-blue-500 rounded-3xl p-6 shadow-2xl">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 px-3 py-1 rounded-full text-xs font-semibold">
                ⭐ Most Popular
              </span>

              <h2 className="text-2xl font-bold">Premium</h2>
              <p className="text-gray-300 mt-2 text-sm">
                Everything you need for serious price tracking.
              </p>

              <div className="mt-6">
                <span className="text-4xl font-bold">₹199</span>
                <span className="text-gray-300 text-sm"> / month</span>
              </div>

              <ul className="mt-6 space-y-3 text-gray-200 text-sm">
                <li>✅ Unlimited product tracking</li>
                <li>✅ Instant price alerts</li>
                <li>✅ Email notifications</li>
                <li>✅ Priority support</li>
              </ul>

              <button
                className="w-full mt-8 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 transition font-semibold cursor-pointer"
                onClick={handlePayment}
              >
                Upgrade to Premium
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
