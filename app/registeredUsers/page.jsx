// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// //import Navigation from "../../components/Navigation";
// import  "../styles/registeredUsers.module.css";

// export default function RegisteredUsers() {
//   const router = useRouter();

//   const [users, setUsers] = useState(
//     JSON.parse(localStorage.getItem("users")) || []
//   );

//   return (
//     <div className="container-RU">
      
//       <div className="card-RU">
//         <h2>Registered Users</h2>

//         {users.map((user, index) => (
//           <p key={index}>{user.name}</p>
//         ))}

//         <button onClick={() => router.push("/createUser")}>
//           Create User
//         </button>
//       </div>
//     </div>
//   );
// } 


"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import "../styles/registeredUsers.module.css";

export default function RegisteredUsers() {
  const router = useRouter();

  const [users, setUsers] = useState([]);

  // ✅ Protect page
  useEffect(() => {
    const currentUser = JSON.parse(
      localStorage.getItem("user")
    );

    if (!currentUser) {
      router.push("/login");
    } else {
      const savedUsers =
        JSON.parse(localStorage.getItem("users")) || [];

      setUsers(savedUsers);
    }
  }, []);

  return (
    <div className="container-RU">
      <div className="card-RU">
        <h2>Registered Users</h2>

        {users.map((user, index) => (
          <p key={index}>{user.name}</p>
        ))}

        <button
          onClick={() => router.push("/createUser")}
        >
          Create User
        </button>
      </div>
    </div>
  );
}