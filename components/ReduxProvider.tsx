"use client";
import { store } from "@/store/store";
import { Provider } from "react-redux";
import UserSync from "./UserSync";

const ReduxProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store}>
      <UserSync />
      {children}
    </Provider>
  );
};

export default ReduxProvider;
