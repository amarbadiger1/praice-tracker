"use client";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { CgProfile } from "react-icons/cg";

const Navbar = () => {
  const session = useSession();
  const router = useRouter();
  const handleLogout = async () => {
    await signOut();
  };

  return (
    <div className="h-16 bg-white/5 flex justify-between items-center px-10">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
        Price Tracker
      </h1>
      <div className="flex items-center justify-center gap-4">
        {session.status != "authenticated" || (
          <CgProfile
            onClick={() => {
              router.push("/profile");
            }}
            className="text-2xl cursor-pointer"
          />
        )}

        {session.status == "authenticated" ? (
          <button
            className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20 cursor-pointer"
            onClick={handleLogout}
          >
            Sign Out
          </button>
        ) : (
          <button
            className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20 cursor-pointer"
            onClick={() => {
              router.push("/login");
            }}
          >
            Sign In
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
