"use client";
import Navbar from "@/components/Navbar";
import { useSession } from "next-auth/react";

export default function Home() {
  const session = useSession();

  

  return (
    <div className="min-h-screen bg-linear-135 from-slate-950 via-blue-950 to-indigo-950 text-white">
      <Navbar />
      {session?.data?.user.email}
    </div>
  );
}
