"use client";

import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { CgProfile } from "react-icons/cg";
import { IoIosFlash } from "react-icons/io";
import { FiTrendingUp } from "react-icons/fi";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { status } = useSession();
  const router = useRouter();
  const user = useSelector((state: any) => state?.user);

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-900 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Logo */}
        <div
          onClick={() => router.push("/")}
          className="flex items-center gap-2 cursor-pointer select-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/30">
            <FiTrendingUp className="text-xl text-white" />
          </div>

          <div>
            <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Price Tracker
            </h1>
            <p className="hidden sm:block text-xs text-gray-400">
              Smart Shopping
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 sm:gap-3">
          {status === "authenticated" && (
            <button
              onClick={() => router.push("/payment")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 transition-all duration-300"
              title="Upgrade to Premium"
            >
              <IoIosFlash className="text-xl text-amber-400 cursor-pointer" />
            </button>
          )}

          {status === "authenticated" && (
            <button
              onClick={() => router.push("/profile")}
              className="transition-transform duration-300 hover:scale-105"
            >
              {user?.image ? (
                <img
                  src={user.image}
                  alt="Profile"
                  className="h-10 w-10 rounded-full border-2 border-blue-500 object-cover cursor-pointer"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10">
                  <CgProfile className="text-2xl text-gray-200 cursor-pointer" />
                </div>
              )}
            </button>
          )}

          {status === "authenticated" ? (
            <button
              onClick={handleLogout}
              className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-white/15 hover:border-white cursor-pointer"
            >
              Sign Out
            </button>
          ) : (
            <button
              onClick={() => router.push("/login")}
              className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-700 cursor-pointer"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
