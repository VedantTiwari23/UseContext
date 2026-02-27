import React from 'react'
import { useState,useContext } from 'react';
import UserContext from '../Context/UserContext';

function Profile() {
    //ABB HAM LOG DATA LEE RHE HAI
    // Ye userContextProvider.jsx ka user hai isme ham value de rhe hai
    const {user}=useContext(UserContext);

    if(!user){
        return <div className='profile'>Pease Login..!</div>
    }
    return(
        <>
        <div className='profile text-black'>Namaste {user.username}</div>
        </>
    )
}

export default Profile