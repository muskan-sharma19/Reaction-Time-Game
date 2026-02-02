import React from 'react';
import { useState,useRef} from 'react';
function App() {
  const[time,setTime]=useState(1);
  const[paused,setPaused]=useState(false);
  const[showBox,setShowBox]=useState(false);
  const[history,setHistory]=useState([]);
  const[postion,setPosition]=useState({top:0,left:0});
  const timerRef=useRef(null);
  const startTimeRef=useRef(null);
  const interval=useRef(null);
  const startGame=()=>{
    clearInterval(interval.current);
    setPaused(false);
    setShowBox(true);
     startTimeRef.current=Date.now();
    interval.current=setInterval(()=>{
      setPosition({top:Math.random()*200,left:Math.random()*360})
      setShowBox(true)
    }, (time*1000))
  }
  const pauseGame=()=>{
    clearInterval(interval.current);
    const reactionTime=Date.now()-startTimeRef.current;
     setPaused(true);
     setPosition({top:Math.random()*200,left:Math.random()*360})
  }
  const resetGame=()=>{
      clearInterval(interval.current);
       setShowBox(false);
      setPaused(false);
      setHistory([]);
  }
  const styles = {
    main: {
      padding: '20px',
    },
    title: {
      color: '#5C6AC4'
    },
  };
const handleTime=()=>{
  const reactionTime=((Date.now()-startTimeRef.current)/1000).toFixed(2);
  setHistory((prev)=>[...prev,
  {click:prev.length+1,time:reactionTime}
   ] );
   setPosition({top:Math.random()*200,left:Math.random()*360})
}
const handleBox=(e)=>{
  handleTime()
  setTime(e.target.value)
  setHistory([])
}
console.log()
  return (
    <div style={styles.main}>
    
      
        <div class="container">
      <button class="start" onClick={startGame}>Start</button>
      <button class="pause" onClick={pauseGame}>Pause</button>
      <button class="reset" onClick={resetGame}>Reset</button>
      
      <input type="number" class="inputBox" value={time} 
      onChange={(e)=>handleBox(e)}/>
      <div className="randomClickContainer">
      {showBox&&
      (
      <div  
      onClick={handleTime} 
      style={{top:postion.top,
      left:postion.left,
       width:20,
       height:20,
       background: "red",
      position:"absolute",
      cursor:"pointer"}}
  >
      </div>)}
      </div>
      <table style={{margin:"auto",
        borderCollapse:"collapse",
        width:300,
        border:"1px solid black"
      }}>
        <thead>
          <tr>
            <th>Mouse Click Number</th>
            <th>Reaction Time</th>
          </tr>
        </thead>
        <tbody>
          {history.map((i)=>(
          <tr key={i.click}>
            <td>{i.click}</td>
            <td>{i.time}</td>
          </tr>
          
          ))}
        </tbody>
        
      </table>
      </div>
      </div>
  
  )
}

export default App
