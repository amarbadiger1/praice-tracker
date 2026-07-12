"use client";

import { useSelector } from "react-redux";
import moment from "moment";
import Image from "next/image";
import { CgProfile } from "react-icons/cg";
import { useRouter } from "next/navigation";

const ProfilePage = () => {
  const user = useSelector((state: any) => state?.user);
  const router = useRouter();
  const handleEditProfile = () => {
    try {
      router.push(`/editprofile/${user?.id}`);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-2xl">
          {/* Header */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
            {user?.image ? (
              <Image
                src={user.image}
                alt="Profile"
                width={90}
                height={90}
                priority
                className="rounded-full border-2 border-blue-500"
              />
            ) : (
              <CgProfile className="text-7xl" />
            )}

            <div>
              <h1 className="text-3xl font-bold">{user?.name}</h1>
              <p className="text-gray-400">{user?.email}</p>
              <span className="mt-2 inline-block rounded-full bg-blue-500/20 px-3 py-1 text-sm text-blue-300">
                Premium User
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-center">
              <h2 className="text-3xl font-bold text-cyan-400">18</h2>
              <p className="mt-2 text-gray-400">Tracked Products</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-center">
              <h2 className="text-3xl font-bold text-green-400">12</h2>
              <p className="mt-2 text-gray-400">Price Alerts</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-center">
              <h2 className="text-3xl font-bold text-yellow-400">₹8,450</h2>
              <p className="mt-2 text-gray-400">Money Saved</p>
            </div>
          </div>

          {/* Account Info */}
          <div className="mt-10 rounded-xl border border-white/10 bg-white/5 p-6">
            <h2 className="mb-5 text-xl font-semibold">Account Information</h2>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-400">Full Name</p>
                <p className="text-lg">{user?.name}</p>
              </div>

              <div>
                <p className="text-sm text-gray-400">Email</p>
                <p className="text-lg">{user?.email}</p>
              </div>

              <div>
                <p className="text-sm text-gray-400">Member Since</p>
                <p className="text-lg">
                  {moment(user?.createdAt).format("DD MMM YYYY")}
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex gap-4">
            <button
              className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold transition hover:bg-blue-700 cursor-pointer"
              onClick={handleEditProfile}
            >
              Edit Profile
            </button>

            <button className="rounded-lg border border-red-500/30 bg-red-500/10 px-5 py-2.5 font-semibold text-red-400 transition hover:bg-red-500 hover:text-white cursor-pointer">
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
