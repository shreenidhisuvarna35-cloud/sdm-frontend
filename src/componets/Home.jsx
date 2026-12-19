import React from 'react'
import {useNavigate } from "react-router-dom"

export default function Home() {
 const nav = useNavigate();
  return (
    <div>Home
      <button onClick={()=>nav("/shree")}>About</button>
      <button onClick={()=>nav("/nidhi")}>Products</button>
      <button onClick={()=>nav("/sdm")}>State</button>
      <button onClick={()=>nav("/from")}>Form</button>
    </div>
  )
}
