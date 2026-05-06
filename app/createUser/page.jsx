"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navigation from "../../components/Navigation";

export default function CreateUser() {
  const router = useRouter();

  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push({ name });

    localStorage.setItem("users", JSON.stringify(users));

    router.push("/registeredUsers");
  };

  return (
    <div className="container">
      <Navigation />

      <form onSubmit={handleSubmit}>
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}