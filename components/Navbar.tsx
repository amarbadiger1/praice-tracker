"use client";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { CgProfile } from "react-icons/cg";
import { useSelector } from "react-redux";

const Navbar = () => {
  const session = useSession();
  const router = useRouter();
  const user = useSelector((state: any) => state?.user);

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <div className="h-16 bg-white/5 flex justify-between items-center px-10">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
        Price Tracker
      </h1>
      <div className="flex items-center justify-center gap-4">
        {session.status === "authenticated" && (
          <div
            onClick={() => {
              router.push("/profile");
            }}
            className="cursor-pointer"
          >
            {user?.image ? (
              <img
                src={user?.image}
                alt="Profile"
                className="w-8 h-8 rounded-full"
              />
            ) : (
              <CgProfile className="w-7 h-7 font-light" />
            )}
          </div>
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
