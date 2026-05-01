// //import { Link } from "react-router-dom";
// import Link from "next/link";

// function Navigation() {
//   const user = JSON.parse(localStorage.getItem("user"));

//   return (
//     <nav className="nav">
//       {user ? (
//         <>
//           <Link to="/dashboard">Dashboard</Link>
//           <Link to="/registeredUsers">Registered Users</Link>
//            <Link to="/profile">Profile</Link>
//         </>
//       ) : (
//         <>
//           <Link to="/">Register</Link>
//           <Link to="/login">Login</Link>
//         </>
//       )}
//     </nav>
//   );
// }

// export default Navigation;




"use client";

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