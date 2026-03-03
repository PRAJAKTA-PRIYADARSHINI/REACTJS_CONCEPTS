import axios from 'axios'
import { h1 } from 'framer-motion/client'
import React, { useEffect, useState } from 'react'

const Axiosconcept = () => {
    const[product,setproduct]=useState([])
    //!aXios is a third party library. it is used to handle the api/http request in frontend with minimal code
    //!http methods= POST,GET,PUT,PATCH,DELETE
    //!return promise as anything dealing with outside the frontend then it will return a promise
    //!promise is non blocking code 
    //! async wait is fastest code
    //! then catch is a organised code
    const fdata=async()=>{
        // const result=await axios.get("https://fakestoreapi.com/products")
        // console.log(result.data)
        const {data}=await axios.get("https://fakestoreapi.com/products")
        // console.log(data)
        setproduct(data)
    }
    useEffect(()=>{
        fdata()
    },[])
  return (
    <div>
        {product.length===0?"loading....":product.map((ele,index)=>{
            return<h1 key={index}>{ele.title}</h1>
        })
        }
    </div>
  )
}

export default Axiosconcept
//!POST- TO POST THE DATA
//!PUT- DATA IS PRESENT AND UPDATE THE DATA, COMPLETELY REMOVE THE OLD OBJECT AND REPLACE WITH NEW OBJECT
//!PATCH- UPDATE THE NECESSARY KEY-VALUE AND KEEP THE REMAINING DATA,PARTIALLY REMOVE
//!DELETE- DELETE THE DATA