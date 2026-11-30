// import UserDetails from "@/Components/UserDetails"
// export default function Navbar({name}) {
//     return (
//         <nav>
      
//             <h1>this is a nav bar</h1>
//             <UserDetails name={name} />
//         </nav>
//     )}
"use client";
import { useContext } from "react";
import { UserContext } from "@/app/Context/UserContext";
export default function Navbar() {
    const { name } = useContext(UserContext);
    return (
         <h2>welcome,{name}</h2>
    );
}