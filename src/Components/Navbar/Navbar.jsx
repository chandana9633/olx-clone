import React, { useEffect, useState } from "react"
import "./Navbar.css"
import logo from "../../assets/Images/logo.png"
import { Link } from "react-router-dom"

import { auth } from "../../firebase/firebase"
import { onAuthStateChanged, signOut } from "firebase/auth"

const Navbar = () => {

const [user,setUser] = useState(null)

useEffect(()=>{

const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
setUser(currentUser)
})

return ()=>unsubscribe()

},[])

const handleLogout = async ()=>{
await signOut(auth)
}

return (
<div className="navbar">

<img src={logo} className="logo" alt="logo"/>

<input
className="location"
type="text"
placeholder="Search city, area, or locality"
/>

<input
className="search"
type="text"
placeholder="Find Cars, Mobile Phones and more"
/>

<div className="navButtons">

{user ? (
<>
<span>Hello {user.displayName}</span>

<Link to="/sell">
<button>SELL</button>
</Link>

<button onClick={handleLogout}>Logout</button>
</>
) : (
<>
<Link to="/login"><button>Login</button></Link>
<Link to="/signup"><button>Signup</button></Link>
</>
)}


</div>

</div>
)
}

export default Navbar