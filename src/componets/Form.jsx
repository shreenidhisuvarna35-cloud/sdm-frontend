import React, { useEffect, useState } from 'react'
import { data } from 'react-router-dom'
import Card from './Card'
import axios from 'axios'

export default function Form() {
 const [data,setData]= useState({
    pname:'',
    pprice:0,
    pimage:''
 })
 const [products,setproducts]=useState([])
 const handlechage=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
 }   
 const handlesumbit=async()=>{
 try {
   const res=await axios.post ("http://localhost:5000/api/add",data)
    console.log(res) 
    alert("data added") 
   } catch (error) {
     console.log(error) 
     alert("not added data")
   }
}
 const fetchData=async()=>{
try {
   const dt= await axios.get("http://localhost:5000/api/ret")
   setproducts(dt.data.data)
   console.log(dt)
} catch (error) {
   console.log(error)
}
}
useEffect(()=>fetchData,[products])
 return (
    <div>
            <label>Name:</label>
            <input type="text"placeholder='product name' name='pname'onChange={handlechage} value={data.pname}/>
            <br />
            <label>Price</label>
            <input type="number"placeholder='product price' name='pprice'onChange={handlechage} value={data.pprice}/>
            <br />
            <label>Image</label>
            <input type="text"placeholder='product image' name='pimage'onChange={handlechage} value={data.pimage}/>
         <button onClick={handlesumbit}>sumbit</button>
         <div style={{display:"flex",gap:"50px"}}>
            {products.map((prod,idx)=>(
                <Card key={idx} image={prod.pimage} name={prod.pname} price={prod.pprice} pid={prod._id}/>
                ))}
            </div>
       </div>
  )
}
