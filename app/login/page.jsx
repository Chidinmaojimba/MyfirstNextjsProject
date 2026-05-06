"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navigation from "../../components/Navigation";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = users.find((u) => u.email === email);

    if (!foundUser) {
      setMessage("User not found");
      return;
    }

    if (foundUser.password !== password) {
      setMessage("Wrong password");
      return;
    }

    localStorage.setItem("user", JSON.stringify(foundUser));
    router.push("/dashboard");
  };

  return (
    <div className="container">
      <Navigation />

      <div className="card">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
          <button type="submit">Login</button>
        </form>

        {message && <p>{message}</p>}
      </div>
    </div>
  );
}