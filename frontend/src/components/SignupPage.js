import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import RegForm from "./RegForm";

const SignupPage = () => {
    return (
      <div className="signup-page">
        <Header />
        <RegForm />
        <Footer />
      </div>
    );
};

export default SignupPage;
