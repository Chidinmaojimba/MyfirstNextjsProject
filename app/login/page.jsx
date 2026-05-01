// import { useState } from "react";
// //import { useNavigate, Link } from "react-router-dom";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import Navigation from "./Navigation";

// function Login() {
//  // const navigate = useNavigate();
//  const router = useRouter();

  
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const [message, setMessage] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       setMessage("Fill all inputs");
//       return;
//     }

//     const users = JSON.parse(localStorage.getItem("users")) || [];

//     const foundUser = users.find((user) => user.email === email);

//     if (!foundUser) {
//       setMessage("User not found");
//       return;
//     }

//     if (foundUser.status === "deleted") {
//       alert("This user has been deactivated");
//       return;
//     }

//     if (foundUser.password !== password) {
//       setMessage("Incorrect password");
//       return;
//     }

//     localStorage.setItem("user", JSON.stringify(foundUser));
//     navigate("/dashboard");
//   };

//   return (
//     <div className="container">
//       <Navigation />

//       <div className="card">
//         <h2>Login</h2>

//         <form onSubmit={handleLogin}>
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <button type="submit">Login</button>
//         </form>

       
//         {message && <p>{message}</p>}

//         <p>
//           Don't have an account?{" "}
//           <Link to="/">Sign Up</Link>
//           {/* router.push("/registeredUsers") */}
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;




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