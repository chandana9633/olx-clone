import React, { useState } from "react"
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "../../../firebase/firebase"
import { useNavigate } from "react-router-dom"
import "./Login.css"
import logo from "../../../assets/Images/logo.png"

const Login = () => {

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const navigate = useNavigate()

const handleLogin = async ()=>{

try{

await signInWithEmailAndPassword(auth,email,password)

alert("Login Successful")

navigate("/")

}catch(error){
alert(error.message)
}

}

return(

<div className="loginPage">

<img
className="logo"
src={logo}
alt="olx"
/>

<div className="loginCard">

<h2>Login</h2>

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

<button onClick={handleLogin}>
Login
</button>

<p>
Don't have an account? <span onClick={()=>navigate("/signup")}>Signup</span>
</p>

</div>

</div>

)

}

export default Login