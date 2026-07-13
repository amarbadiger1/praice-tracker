"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { FcGoogle } from "react-icons/fc";
import { signIn } from "next-auth/react";

const Register = () => {
  const router = useRouter();

  const [data, setData] = useState<{
    name: string;
    email: string;
    password: string;
  }>({
    name: "",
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
      const result = await axios.post("/api/auth/register", data);
      toast.success(result.data.message);
      router.push("/login");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Something went wrong");
      } else {
        toast.error("Something went wrong");
      }
    }
  };
  return (
    <div className="min-h-screen bg-linear-135 from-slate-950 via-blue-950 to-indigo-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">Sign up</h1>
          <p className="mt-2 text-sm text-gray-400">
            Sign up to Open your account
          </p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Name
            </label>
            <input
              value={data.name}
              onChange={(e) => {
                setData({ ...data, name: e.target.value });
              }}
              type="text"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
            />
          </div>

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

          <button
            type="submit"
            className="w-full rounded-lg mt-2 bg-blue-600 py-3 font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30 active:scale-[0.98]"
          >
            Sign Up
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
          Already have an account?{" "}
          <span
            onClick={() => {
              router.push("/login");
            }}
            className="cursor-pointer font-medium text-blue-400 hover:text-blue-300"
          >
            Sign In
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
