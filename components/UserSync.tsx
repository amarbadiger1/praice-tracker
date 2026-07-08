import React, { useEffect } from "react";
import ReduxProvider from "./ReduxProvider";
import { useDispatch } from "react-redux";
import { prisma } from "@/lib/prisma";
import { useSession } from "next-auth/react";
import { setUser } from "@/store/features/userSlice";
import axios from "axios";

const UserSync = () => {
  const dispatch = useDispatch();

  const fetchUser = async () => {
    try {
      const result = await axios.get("/api/user");
      dispatch(setUser(result?.data));
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchUser();
  });

  return null;
};

export default UserSync;
