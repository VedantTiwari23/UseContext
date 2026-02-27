import React from 'react';
import { useState } from 'react';
import UserContext from './UserContext';

//Ye method hai
const UserContextProvider= ({children}) =>{
    const [user,setUser]=useState(null);

    return(
        // Kon sa value pass krna hai wo bhi likhna hoga jo vaalue me as a object pass krenge
        <UserContext.Provider value={{user,setUser}}>
        {/* jo bhi compnenet hai usko likh do */}
        {children}
        </UserContext.Provider>
    )
}

export default UserContextProvider