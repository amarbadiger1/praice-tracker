"use client";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  const router = useRouter();
  const [data, setData] = useState<{ email: string; password: string }>({
    email: "",
    password: "",
  });
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (data.email == "" || data.password == "") {
      toast.error("Email & Password Both are Required");
      return;
    }

    try {
      const result = await signIn("credentials", { ...data, redirect: false });
      if (result?.error) {
        toast.error(result.error);
        return;
      }
      if (result?.ok == true) {
        router.push("/");
      }
    } catch (error: any) {
      toast.error("Something Went Wrong");
    }
  };

  return (
    <div className="min-h-screen bg-linear-135 from-slate-950 via-blue-950 to-indigo-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
          <p className="mt-2 text-sm text-gray-400">
            Sign in to continue to your account
          </p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Email
            </label>
            <input
              value={data.email}
              onChange={(e) => {
                setData({ ...data, email: e.target.value });
              }}
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Password
            </label>
            <input
              value={data.password}
              onChange={(e) => {
                setData({ ...data, password: e.target.value });
              }}
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-lg border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <button type="button" className="text-blue-400 hover:text-blue-300">
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30 active:scale-[0.98] cursor-pointer"
          >
            Sign In
          </button>
        </form>

        <button
          type="button"
          onClick={() => {
            signIn("google");
          }}
          className="w-full rounded-lg mt-3 bg-white/90 py-3 text-black-600 transition-all hover:bg-white/80 hover:shadow-lg hover:shadow-white-600/30 active:scale-[0.98] flex items-center justify-center gap-4 cursor-pointer"
        >
          <FcGoogle /> Sign In With Google
        </button>

        <p className="mt-6 text-center text-sm text-gray-400">
          Don't have an account?{" "}
          <span
            onClick={() => {
              router.push("/register");
            }}
            className="cursor-pointer font-medium text-blue-400 hover:text-blue-300"
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
