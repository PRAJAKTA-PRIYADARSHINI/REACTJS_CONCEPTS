import React, { useState,useEffect } from 'react'
// import Useeffectchild from './Useeffectchild';

import { toast } from 'react-toastify';
import Useeffectchild from './Useeffectchild';

const Usereftask = () => {
    const [product,setproduct]=useState([])
    const fdata=async()=>{
        try {
            const data=await fetch("https://fakestoreapi.com/products");
            const res=await data.json()
            setproduct(res)
        } catch (error) {
            toast.error("products cannot be loaded")
        }
    }
    useEffect(()=>{
        fdata();
    },[]);
    // console.log(product)
  return (
    <div>
        <h1>fakestore</h1>
        {
            product.length===0?<h1>loading...............</h1>:<Useeffectchild data={product}/>
        }
        
    </div>
    
  )
}

export default Usereftask