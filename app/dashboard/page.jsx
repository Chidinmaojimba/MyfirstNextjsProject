"use client";

import { useRouter } from "next/navigation";
import Navigation from "../../components/Navigation";

export default function Dashboard() {
  const router = useRouter();

  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user"))
      : null;

  if (!user) return <h2>Please login first</h2>;

  const logout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  return (
    <div className="container">
      <Navigation />

      <div className="card">
        <h2>Dashboard</h2>
        <p>{user.name}</p>
        <p>{user.email}</p>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}