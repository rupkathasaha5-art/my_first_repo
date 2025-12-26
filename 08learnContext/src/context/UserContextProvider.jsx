import React, { useState } from 'react';
import UserContext from './UserContext.js';

const UserContextProvider = ({children}) => {//{children} refers to any jsx component that is passed inside the provider wrapper
    const [user,setUser]=React.useState(null)
    //UserContext.Provider wraps components and shares values with them
    /*user is passed for read only tasks but the setter func is needed for login,logout,updating profile */ 
    return(
        <UserContext.Provider value={{user,setUser}}>
            {children}
        </UserContext.Provider>
    )
}
export default UserContextProvider;