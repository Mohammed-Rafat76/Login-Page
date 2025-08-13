import React, { useEffect, useRef } from "react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  let navigate = useNavigate();
  const emailInput = useRef();
  const passwordInput = useRef();
  const userNameInput = useRef();
  const handleForm = () => {
    event.preventDefault();
    let email = emailInput.current.value;
    let pass = passwordInput.current.value;
    let userName = userNameInput.current.value;
    let users = JSON.parse(localStorage.getItem("users")) || [];
    if (!email || !pass || !userName) {
      toast.error("Username or Password or email is empty");
    } else {
      let userIsHere = users.some((el) => {
        return el.email == email && el.pass == pass;
      });
      if (userIsHere) {
        localStorage.setItem("activUser", userName);
        toast.success("Login Success");
        navigate("/home");
      } else {
        toast.error("Wrong Username or Password");
      }
    }
  };
  const SignUp = () => {
    event.preventDefault();
    let email = emailInput.current.value;
    let pass = passwordInput.current.value;
    let userName = userNameInput.current.value;
    if (email && pass && userName) {
      localStorage.setItem(
        "users",
        JSON.stringify([{ email: email, pass: pass, userName: userName }])
      );
      localStorage.setItem("activUser", userName);
      toast.success("Login Success");
      navigate("/home");
    } else {
      toast.error("Enter Your Data Please");
    }
  };

  useEffect(() => {
    let userIsActive = localStorage.getItem("activeUser");
    if (userIsActive) {
      navigate("/Home");
    }
  }, []);
  return (
    <div className="container flex justify-center items-center w-full h-[100vh]">
      <form
        onSubmit={handleForm}
        className="w-[90%] md:w-[450px] bg-gray-400 rounded-3xl p-3 flex flex-col justify-center items-center gap-4 "
      >
        <p className="font-bold text-black">Welcom Back , Login Please</p>
        <input
          ref={userNameInput}
          type="text"
          placeholder="Enter your userName"
          className="input w-full text-violet-500"
        />
        <input
          ref={emailInput}
          type="text"
          placeholder="Enter your email"
          className="input w-full text-violet-500"
        />
        <input
          ref={passwordInput}
          type="password"
          placeholder="Enter your password"
          className="input w-full text-violet-500"
        />
        <button
          onClick={handleForm}
          className="btn btn-success w-full btn-soft"
        >
          Login
        </button>
        <button onClick={SignUp} className="btn btn-primary w-full btn-soft">
          Sign Up
        </button>
      </form>
    </div>
  );
}
