import React, { useState } from "react"
import { auth } from "../../../firebase/firebase"
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth"
import { useNavigate } from "react-router-dom"
import "./Signup.css"
import logo from "../../../assets/Images/logo.png"

const Signup = () => {

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const navigate = useNavigate()

const handleSignup = async ()=>{

try{

const userCredential = await createUserWithEmailAndPassword(auth,email,password)

await updateProfile(userCredential.user,{
displayName:name
})

alert("User Created Successfully")

navigate("/")

}catch(error){
alert(error.message)
}

}

return(

<div className="signupPage">

<img
className="logo"
src={logo}
alt="olx"
/>

<div className="signupCard">

<h2>Create Account</h2>

<input
type="text"
placeholder="Enter Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
type="email"
placeholder="Enter Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Enter Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button onClick={handleSignup}>
Create Account
</button>

<p>
Already have an account? 
<span onClick={()=>navigate("/login")}> Login</span>
</p>

</div>

</div>

)

}

export default Signup