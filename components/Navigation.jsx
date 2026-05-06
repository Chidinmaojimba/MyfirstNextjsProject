

import Link from "next/link";

export default function Navigation() {
  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user"))
      : null;

  return (
    <nav className="nav">
      {user ? (
        <>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/registeredUsers">Registered Users</Link>
          <Link href="/profile">Profile</Link>
        </>
      ) : (
        <>
          <Link href="/">Register</Link>
          <Link href="/login">Login</Link>
        </>
      )}
    </nav>
  );
}