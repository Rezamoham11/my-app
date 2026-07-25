import React from "react";
import Form from "../components/register/Form";
import Image from "../components/register/Image";

const RegisterPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-5xl w-full bg-white shadow-xl rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <Image />
        <Form />
      </div>
    </div>
  );
};

export default RegisterPage;
