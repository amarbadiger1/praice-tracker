"use client";

import { useState } from "react";

export default function EditProfile() {
  const [name, setName] = useState("Amar Badiger");
  const [email, setEmail] = useState("amar@example.com");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <h1 className="mb-8 text-3xl font-bold">Edit Profile</h1>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-gray-400">
              Full Name
            </label>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/10 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-400">Email</label>

            <input
              value={email}
              disabled
              className="w-full cursor-not-allowed rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-gray-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-400">
              Profile Image URL
            </label>

            <input
              placeholder="https://..."
              className="w-full rounded-lg border border-white/10 bg-white/10 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button className="rounded-lg border border-white/10 px-5 py-2 hover:bg-white/10">
              Cancel
            </button>

            <button className="rounded-lg bg-blue-600 px-5 py-2 font-semibold hover:bg-blue-700">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
