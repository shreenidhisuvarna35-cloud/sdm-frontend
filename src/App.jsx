//IMPORT
//function
//export
import React from "react";
import Card from "./componets/Card";
import {BrowserRouter,Routes,Route} from "react-router-dom"
import About from "./componets/About"; 
import Home from "./componets/Home";
import Products from "./componets/Products";
import State from "./componets/State";
import Form from "./componets/Form";
export default function App(){
//java script
  return(
  //design  html like code
  <>
<BrowserRouter>
<Routes>
  <Route path="/"element={<Home/>}/>
  <Route path="/shree" element={<About/>}/>
  <Route path="/nidhi" element={<Products/>}/>
  <Route path="/sdm" element={<State/>}/>
  <Route path="/form" element={<Form/>}/>
</Routes>
</BrowserRouter>
  </>
)
}
