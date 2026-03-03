import React from "react";
import Header from "../components/layout/Header";

const AuthLayout = ({ children }) => {
  return (
    <>
      <Header />
      {children}
    </>
  );
};

export default AuthLayout;