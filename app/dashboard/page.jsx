// import { useState } from "react";
// //import { useNavigate } from "react-router-dom";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import Navigation from "./Navigation";

// function Dashboard() {
//  // const navigate = useNavigate();
//   const router = useRouter();

//   const [user, setUser] = useState(
//     JSON.parse(localStorage.getItem("user"))
//   );

 
//   if (!user) {
//     return <h2>No user found. Please login first.</h2>;
//   }

//   const handleLogout = () => {
//     localStorage.removeItem("user"); // remove current user
//     setUser(null); // update UI immediately
//    // navigate("/"); 
//     router.push("/")
    
//   };

//   return (
     
//      <div className="container">
//       <Navigation />
//     <div className="card">
      
     
//       <h2>Dashboard</h2>

//       <p>Name: {user.name}</p>
//       <p>Email: {user.email}</p>
//       <p>Age: {user.age}</p>

//       <button onClick={handleLogout}>
//         Logout
//       </button>
//     </div>
//     </div>
//   );
// }

// export default Dashboard;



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