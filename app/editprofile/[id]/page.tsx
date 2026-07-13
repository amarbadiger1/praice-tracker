"use client";

import axios from "axios";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { CgProfile } from "react-icons/cg";
import { useSelector } from "react-redux";

export default function EditProfile() {
  const user = useSelector((state: any) => state?.user);
  const { id } = useParams();
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }

    const prev = URL.createObjectURL(file);

    setPreview(prev);
    setImage(file);
  };

  const handleSubmit = async () => {
    const formData = new FormData();

    formData.append("name", name);

    if (image) {
      formData.append("image", image);
    }
    try {
      setLoading(true);
      const res = await axios.patch(`/api/edit/${id}`, formData);
      toast.success(res.data.message);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Something went wrong");
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPreview(user.image || "");
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <h1 className="mb-8 text-center text-3xl font-bold">Edit Profile</h1>

        {/* Profile Image */}
        <div
          className="mb-8 flex flex-col items-center"
          onClick={() => {
            fileInputRef.current?.click();
          }}
        >
          <input
            type="file"
            accept="image/*"
            hidden
            ref={fileInputRef}
            onChange={handleImageChange}
          />
          {preview ? (
            <Image
              src={preview}
              alt="Profile"
              width={90}
              height={90}
              className="rounded-full border-2 border-blue-500 object-cover"
            />
          ) : (
            <CgProfile className="text-7xl text-gray-300" />
          )}
        </div>

        {/* Form */}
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

            <p className="w-full cursor-not-allowed rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-gray-400">
              {user?.email}
            </p>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              disabled={loading}
              onClick={handleSubmit}
              className="rounded-lg bg-blue-600 px-5 py-2 font-semibold transition hover:bg-blue-700 cursor-pointer"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
