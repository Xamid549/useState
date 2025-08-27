import { useState } from 'react';
import './App.css'

function App() {
    
  const [raqam,setRaqam]=useState(0);
  const [show,setShow]=useState(false);
  const [text,setText]=useState("");

    function plus(){
      setRaqam(raqam+1)
      
    }
    function minus(){
      setRaqam(raqam-1)
      
    }

    function ozgartir(e){

      setText(e.target.value)
    }



  return (

            
    <div className='container'>

    <header>
    <h1>Counter</h1>

 <div className="kalk">
      <button onClick={plus}>+</button>
    <h1>{raqam}</h1>
    <button onClick={minus}>-</button>
 </div>
 
   
    </header>
    

    <main>
      
       
    <section className='mars'>
       <h1>Hidden Component</h1>

      <div className="btn_box">
        <button className='btn' onClick={()=>setShow(false)}>Hidden</button>
        <button className='btn2' onClick={()=>setShow(true)}>Show</button>
      </div>

    <div className="rasm" style={{display:show==true?"block":"none"}}>
        <p>Hello my name is Mars</p>
      <img src="./mars.png" alt="" />
    </div>

     
    </section>

     <section className='ron'>
        
         <h1>Input Change</h1>
         <input type="text" onChange={ozgartir} />

         <h3><b>Your Text</b>: {text} </h3>
  

     </section>

    </main>


    </div>
  )
}

export default App