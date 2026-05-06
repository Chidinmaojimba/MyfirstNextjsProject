"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navigation from "../../components/Navigation";

export default function Register() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !age || !password) {
      setMessage("Fill all inputs");
      return;
    }

    const hasNumber = /\d/.test(password);
    if (!hasNumber) {
      setMessage("Password must contain number");
      return;
    }

    const newUser = { name, email, age, password };

    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    setMessage("Registered successfully");

    setName("");
    setEmail("");
    setAge("");
    setPassword("");
  };

  return (
    <div className="container">
      <Navigation />

      <div className="card">
        <h2>Register</h2>

        <form onSubmit={handleSubmit}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
          <input value={age} onChange={(e) => setAge(e.target.value)} placeholder="Age" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
          <button type="submit">Save</button>
        </form>

        {message && <p>{message}</p>}

        <button onClick={() => router.push("/login")}>
          Go to Login
        </button>
      </div>
    </div>
  );
}