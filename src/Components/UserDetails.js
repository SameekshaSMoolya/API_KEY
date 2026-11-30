// export default function UserDetails({name}){
//     return (
//         <div>
//             <h1>this is user details</h1>
//             <p>User name:{name}</p>
//         </div>
//     )
// }
"use client";
import { useContext } from "react";
import { UserContext } from "@/app/Context/UserContext";
export default function UserDetails() {
    const { name ,setName} = useContext(UserContext);
    return (
        <div>
            <h1>Profile</h1>
            <p>Student name: {name}</p>
            <button onClick={() => setName("Sameeksha shekara Moolya")}>Change Name</button>
    
        </div>
    );
}
//in same we can usecartcontext to access the cart data in the cart component. This way, we can avoid prop drilling and make our code more maintainable.