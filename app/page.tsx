"use client";

import Navbar from "@/components/Navbar";
import Products from "@/components/Products";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Home() {
  const session = useSession();
  const router = useRouter();
  const [urlInput, setUrlInput] = useState("");
  const [counter, setCounter] = useState(0);

  const [loading, setloading] = useState(false);

  const handleClick = async (e: any) => {
    e.preventDefault();
    if (urlInput == "") {
      alert("Please Enter something");
      return;
    }
    try {
      setloading(true);
      const result = await axios.post("/api/product", { url: urlInput });
      toast.success(result.data.message);
      setloading(false);
      setUrlInput("");
      setCounter((prev) => prev + 1);
    } catch (error) {
      setloading(false);
      setUrlInput("");
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Something went wrong");
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white overflow-hidden">
      <Navbar />

      {/* Glow */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 h-60 w-60 rounded-full bg-blue-500/20 blur-[100px]" />

      <section className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-24 text-center">
        <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
          🚀 Smart Price Tracking
        </span>

        <h1 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl">
          Never Miss a{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
            Price Drop
          </span>
        </h1>

        <p className="mt-4 max-w-2xl text-base text-gray-300">
          Track products from your favorite stores and receive instant alerts
          when prices drop.
        </p>

        <div className="mt-10 flex w-full max-w-2xl rounded-xl border border-white/10 bg-white/5 p-2 backdrop-blur-lg">
          <input
            type="text"
            value={urlInput}
            onChange={(e) => {
              setUrlInput(e.target.value);
            }}
            placeholder="Paste product URL..."
            className="flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-gray-500"
          />

          <button
            disabled={loading}
            className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold transition hover:scale-105 cursor-pointer"
            onClick={(e) => {
              if (session.status != "authenticated") {
                router.push("/login");
              } else {
                handleClick(e);
              }
            }}
          >
            {loading ? "Tracking..." : "Track"}
          </button>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-gray-400">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
            ⚡ Instant Alerts
          </span>

          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
            📉 Price History
          </span>

          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
            🛒 Multiple Stores
          </span>
        </div>
      </section>

      <section className="flex flex-col items-center justify-center py-16">
        {session.status === "authenticated" ? (
          <Products refresh={counter} />
        ) : (
          <div className="text-center">
            <p className="text-gray-500">
              Please sign in to view and track your products.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
