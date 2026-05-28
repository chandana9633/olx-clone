import React, { useState } from "react";
import { db, storage } from "../../../firebase/firebase";
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import "./Sell.css";

function Sell() {

const [title,setTitle] = useState("")
const [price,setPrice] = useState("")
const [description,setDescription] = useState("")
const [image,setImage] = useState(null)

const handleSubmit = async (e)=>{
e.preventDefault()

try{

/* Upload Image */

const imageRef = ref(storage, `products/${image.name}`)

await uploadBytes(imageRef,image)

const imageUrl = await getDownloadURL(imageRef)

/* Save to Firestore */

await addDoc(collection(db,"products"),{
title,
price,
description,
imageUrl,
createdAt:new Date()
})

alert("Product Uploaded Successfully")

setTitle("")
setPrice("")
setDescription("")
setImage(null)

}catch(error){
console.log(error)
}

}

return(

<div className="sellPage">

<div className="sellCard">

<h2>Sell Your Product</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
placeholder="Product Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

<input
type="number"
placeholder="Price"
value={price}
onChange={(e)=>setPrice(e.target.value)}
/>

<textarea
placeholder="Product Description"
value={description}
onChange={(e)=>setDescription(e.target.value)}
/>

<input
type="file"
onChange={(e)=>setImage(e.target.files[0])}
/>

<button type="submit">
Upload Product
</button>

</form>

</div>

</div>

)

}

export default Sell