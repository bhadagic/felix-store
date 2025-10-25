import ProductLists from "@/components/ProductLists";
import Singleproduct from "@/components/Singleproduct";
import React from "react";

export default async function page({params}) {
    const { Id } = await params
    console.log(Id);
    const res = await fetch(`https://dummyjson.com/products/${Id}`);
    const data = await res.json();
    //console.log(data);
    return (
        <div>
            <Singleproduct products={data}/>
        </div>
    )
};