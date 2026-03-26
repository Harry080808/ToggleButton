import { useState } from 'react'
import './App.css'

const ToggleSwitchButton = () => {
    let [toggle, setToggle] = useState(false);

    function switchToggle(){
        setToggle(toggle => !toggle)
    }
  return (
    <div className="main-switch" onClick={switchToggle} style={toggle? {} : {justifyContent:"flex-start"}}>
      <div className="main-toggle" style={toggle ? {backgroundColor:"green",transform:"TranslateX(100px)",color:"white"} : {backgroundColor:"red",color:"white"}}>{toggle ? <p>ON</p> : <p>OFF</p>}</div>
    </div>
  )
}

export default ToggleSwitchButton
