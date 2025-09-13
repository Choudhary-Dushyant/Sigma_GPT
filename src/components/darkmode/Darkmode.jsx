import React, {useState, useEffect} from 'react'
import { FiSun } from "react-icons/fi";
import { IoMoonOutline } from "react-icons/io5";
import './darkmode.css'

function Darkmode() {
    const[mode, setMode]=useState('darkmode');
    function toggle(){
        if(mode==='darkmode'){
            setMode('lightmode');
        }
        else{
            setMode('darkmode');
        }
    }
    
    useEffect(() =>{
        document.body.className = mode
    }, [mode]);

  return (
    <button className='darkmodebtn' onClick={() =>{
        toggle()
        console.log(mode)
    }}>{mode==="darkmode"?<FiSun />:<IoMoonOutline />}</button>
  )
}

export default Darkmode