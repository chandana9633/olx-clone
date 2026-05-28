import React, { useEffect, useState } from "react";
import Navbar from "../../Navbar/Navbar";
import Categories from "../../Categories/Categories";
import ProductCard from "../../ProductCard/ProductCard";
import { db } from "../../../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";
import "./Home.css";

const Home = () => {

const [products,setProducts] = useState([])

useEffect(()=>{

const fetchProducts = async ()=>{

try{

const querySnapshot = await getDocs(collection(db,"products"))

const productList = querySnapshot.docs.map((doc)=>({
id:doc.id,
...doc.data()
}))

setProducts(productList)

}catch(error){
console.log(error)
}

}

fetchProducts()

},[])

return (

<div>

<Navbar />
<Categories />

<div className="container">

<h2 className="sectionTitle">Fresh recommendations</h2>

<div className="products">

{products.map((item)=>(
<ProductCard
key={item.id}
image={item.imageUrl}
price={item.price}
title={item.title}
/>
))}

</div>

</div>

</div>

)

}

export default Home