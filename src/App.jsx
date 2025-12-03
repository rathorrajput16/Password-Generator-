import { useCallback, useEffect, useState,useRef } from 'react'
import './App.css'

function App() {
const [length,setLength]=useState(7);
const[password,setPassword]=useState("");
const[numallowed,setnumallowed]=useState(false);
const[charallowed,setcharallowed]=useState(false);
const passwordRef = useRef(null)
const passwordgenerator=useCallback(()=>{
let pass="";
let str="ABCDEFGHIJKLMNOPQRSTUVWXYabcdefghijklmnopqrstuvwxyz";
if(numallowed)str+="0123456789";
if(charallowed)str+="!@#$%^&*()_+=-[]{}/?";


for (let index = 0; index <length; index++) {
  let char=Math.floor(Math.random()*str.length+1);
  pass+=str[char];
  
}
setPassword(pass);
},[charallowed,numallowed,length,setPassword]);


useEffect(()=>{
passwordgenerator();
},[charallowed,numallowed,length,passwordgenerator]);


const  copypasswordtoclipboard=useCallback(()=>{
  passwordRef.current?.select();
  window.navigator.clipboard.writeText(password)
},[password])
  return (
    <>
<div className="w-full max-w-md mx-auto mt-10 p-6 bg-neutral-900 rounded-2xl shadow-xl text-white">
  <h2 className="text-xl font-semibold mb-4 text-center">
    Password Generator
  </h2>
  
  <div className="relative">
    <input
      type="text"
       value={password} 
       readOnly
      className="w-full p-3 pr-12 rounded-lg bg-neutral-800 text-sm text-white placeholder:text-neutral-500 border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
      placeholder="Your password appears here..."
      ref={passwordRef}
    />

    <button
       onClick={copypasswordtoclipboard} 
      className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 rounded-lg bg-neutral-700 hover:bg-neutral-600 active:scale-95 transition text-xs font-medium"
    >
      Copy
    </button>
  </div>

 
  <div className="mt-6">
    <div className="flex items-center justify-between mb-1">
      <label className="text-sm text-neutral-300">
        Length
      </label>
      <span className="text-sm font-semibold text-indigo-400">
        { length }
        
      </span>
    </div>

    <input
      type="range"
      min="4"
      max="100"
       value={length} 
       onChange={(e)=>{
        setLength(e.target.value);
       }} 
      className="w-full accent-indigo-500 cursor-pointer"
    />
  </div>

  <div className="mt-5 space-y-3">
    <label className="flex items-center gap-3 text-sm text-neutral-200 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={charallowed} 
        onChange={()=>{
            setcharallowed((prev)=>!prev);
        }}
        className="w-4 h-4 accent-indigo-500 rounded"
      />
      <span>Include Special  Characters</span>
    </label>

    <label className="flex items-center gap-3 text-sm text-neutral-200 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={numallowed} 
        onChange={()=>{
            setnumallowed((prev)=>!prev);
        }}
        className="w-4 h-4 accent-indigo-500 rounded"
      />
      <span>Include Numbers (0–9)</span>
    </label>
   </div>
</div>

    </>
  )
}

export default App
