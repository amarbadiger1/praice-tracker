import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "@/store/features/userSlice";
import axios from "axios";

const UserSync = () => {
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
    fetchUser();
  });

  return null;
};

export default UserSync;
