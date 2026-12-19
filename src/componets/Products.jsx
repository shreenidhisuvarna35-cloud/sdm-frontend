import React from 'react'

import Card from './Card'
import Screenim from '../assets/image.png'
import { useNavigate } from 'react-router-dom'
export default function Products() {
    const nid={color:'red',background:'pink',width:'100px',hieght:'100px',border:'5px'} 
  const nav =useNavigate();
    return (
    <div style={{display:"flex",gap:'10px'}}>
        <Card image={"https://plus.unsplash.com/premium_photo-1694819488591-a43907d1c5cc?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"} name={"dog"} price={400}/>
        <Card image={"https://tiimg.tistatic.com/fp/1/004/328/labrador-dogs-123.jpg"} name={"dog"} price={800}/>
        <Card image={Screenim} name={"dog"} price={400}/>
        <Card image={Screenim} name={"dog"} price={400}/>
        <br />
        
    <button onClick={()=>nav("/")}>Home</button>
    <button onClick={()=>nav("/shree")}>Home</button>
    </div>
  )
}
