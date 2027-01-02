import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../utils/firebase'
import React from 'react'

const App = () => {

   const googleLogin = async()=>{
    const data = await signInWithPopup(auth,googleProvider)
    console.log(data)

   }

   
  return (
    <div className='w-full h-screen bg-slate-950 flex justify-center items-center'>
      <button  onClick={googleLogin}  className='flex justify-center items-center bg-pink-400 cursor-pointer w-56 h-15 rounded-2xl'>
        continue with google </button>
    </div>
  )
}

export default App