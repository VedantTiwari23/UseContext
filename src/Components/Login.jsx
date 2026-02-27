import React from 'react'
import { useState,useContext } from 'react';
import UserContext from '../Context/UserContext';

function Login() {
    const[username,setUsername]=useState("");
    const[password,setPassword]=useState("");
    
    // UserContext.jsx se liye hai ye setUSer
    //DATA HAMLOG BJE rhe HAI AAISE
    const {setUser}=useContext(UserContext);

    const handleSubmit= (e) =>{
        //kyuki by default submit kre tho value url ke through khi na khi chali jaati hai
        e.preventDefault();
        setUser({username,password})

    };
  return (
    <div>
    <h2 className='text-black'>Login</h2>
    <br></br>
    <input type='text'
    className='login-input'
    value={username}
    //koi bhi event ho to wo event ko le kr setUsername me pass kr deena hoga
    onChange={(e)=>setUsername(e.target.value)}
     placeholder='UserName'/>

    <input type='text'
    className='login-input'
    value={password}
    onChange={(e)=>setPassword(e.target.value)}
     placeholder='Password'/>
    <button onClick={handleSubmit} >Submit</button>
    </div>
  )
}

export default Login