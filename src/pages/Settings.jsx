import React from 'react'
import { useNavigate } from 'react-router-dom'
function Settings() {

    const navigate =useNavigate();

    function handleNavigate(){
        navigate("/")
    }

  return (
    <div>
        <h1>Settings</h1>
        <button onClick={handleNavigate}>Move to Home</button>
    </div>
  )
}

export default Settings
