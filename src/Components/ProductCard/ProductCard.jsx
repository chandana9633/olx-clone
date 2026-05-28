import React from "react";
import "./ProductCard.css";

const ProductCard = ({image,price,title}) => {

return (

<div className="productCard">

<img src={image} alt="product"/>

<h3>₹{price}</h3>

<p>{title}</p>

</div>

)

}

export default ProductCard