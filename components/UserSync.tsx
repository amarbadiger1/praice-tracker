import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "@/store/features/userSlice";
import axios from "axios";
import { useSession } from "next-auth/react";

const UserSync = () => {
  const session = useSession();
  const dispatch = useDispatch();

  const fetchUser = async () => {
    try {
      const result = await axios.get("/api/user");

      dispatch(setUser(result?.data?.user));
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    if (session.status === "authenticated") {
      fetchUser();
    }
  }, [session.status, session.data]);

  return null;
};

export default UserSync;
