import React, {useEffect, useState} from 'react'


function Product() {

    let [products, setproducts]=useState([]);
    let [url, seturl]=useState("https://dummyjson.com/products");

    async function fetchdata(){

        let data=await fetch("https://dummyjson.com/products");
        let res = await data.json();

        console.log(res.products);
        setproducts(res.products);

    }
    useEffect(()=>{
        fetchdata();
    },[])   



        return (
            <div>
                <h1>Product Component</h1>

     <button onClick={()=>{seturl("https://dummyjson.com/products")}}>All</button>   
     <button onClick={()=>{seturl("dummyjson.com/products/category/beauty")}}>Beauty</button>      
     <button onClick={()=>{seturl("dummyjson.com/products/category/furniture")}}>Furniture</button>
     <button onClick={()=>{seturl("dummyjson.com/products/category/fragnance")}}>Fragnance</button>

             {
                products.map((product)=>{


       return (
                <div key={product.id}>
                  <h2>{product.title}</h2>
                  <h3>{product.category}</h3>
                  <h3>{product.brand}</h3>
                  <h4>Price: ${product.price}</h4>
                  <p>{product.description}</p>
                  <img src={product.thumbnail}alt="" />
                </div>
        )

    })
  }
</div>
)

}

export default Product