import ProductLists from "@/components/ProductLists";
import React from "react";

export default async function page() {
    const res = await fetch("https://dummyjson.com/products")
    const data = await res.json();
    console.log(data);
    return (
        <div>
            <ProductLists products={data.products}/>
        </div>
    )
};