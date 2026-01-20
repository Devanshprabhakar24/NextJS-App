'use client';
import React  ,{useEffect} from 'react';
import Linkk from 'next/link';
import {useRouter} from 'next/navigation';
import axios from 'axios';

export default function SignupPage() {
    const router=useRouter();
    const [buttonDisabled,setButtonDisabled]=React.useState(false);

    const [user,setUser]=React.useState({
        email: "",
        password: "",
        username: ""
    })
    const OnSignup=async()=>{

    }
useEffect(()=>{
    if(user.email.length>0 && user.password.length>0 && user.username.length>0){
        setButtonDisabled(false);
    }
    else{
        setButtonDisabled(true)
    }

},[user])
    
    return (
       <div className ="flex  flex-col items-center justify-center min-h-screen py-2"><h1>Signup</h1>
       <hr/>
       <label htmlFor='username'> username</label>
       <input 
       id="username"
        className=' w-80 p-2 m-2 bg-white text-black placeholder-gray-400 
             border border-gray-300 rounded-lg 
             focus:outline-none focus:border-gray-600 focus:ring-2 focus:ring-gray-400'
       type='text' 
       value={user.username}
       onChange={(e)=>setUser({...user,username:e.target.value})}
       placeholder='username' />


        <label htmlFor='email'> email</label>
       <input 
       id="email"
        className='w-80 p-2 m-2 bg-white text-black placeholder-gray-400 
             border border-gray-300 rounded-lg 
             focus:outline-none focus:border-gray-600 focus:ring-2 focus:ring-gray-400'
       type='text' 
       value={user.email}
       onChange={(e)=>setUser({...user,email:e.target.value})}
       placeholder='email' />
       


        <label htmlFor='password'> password</label>
       <input 
       id="password"
        className='  w-80 p-2 m-2 bg-white text-black placeholder-gray-400 
             border border-gray-300 rounded-lg 
             focus:outline-none focus:border-gray-600 focus:ring-2 focus:ring-gray-400'
       type='password' 
       value={user.password}
       onChange={(e)=>setUser({...user,password:e.target.value})}
       placeholder='password' />

       <button onClick={OnSignup} className="p-2 border   border-gray-300 rounded-lg mb-4 
        focus:border-gray-600 focus:ring-2 
        focus:ring-gray-400">{buttonDisabled ?"No signup" : "Sign Up"}</button>
                    <Linkk href="/login">Already have an account? Log in</Linkk>

       </div>
       
    )
}