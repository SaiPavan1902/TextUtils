import React,{useState} from 'react'
 
export default function TextForm(props) {
    const handleUpClick = ()=>{
        let upperCase = text.toUpperCase();
        setText(upperCase);
       
    }
    const handleLoClick = ()=>{
        let lowerCase = text.toLowerCase();
        setText(lowerCase);
       
    }
    const handleOnChange = (event)=> {
        setText(event.target.value);

    }
    const [text, setText] = useState("Enter text hear");
  return (
    <>
    <div className='container' style={{color: props.mode==='white'?'#042743':'white'}}>
        <h1 >{props.heading}</h1>
        <div className="mb-3">
            <textarea className="form-control" id="myBox" rows="8" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='white'?'grey':'white',color:props.mode==='#042743'?'white':'black'}}></textarea>   
        </div>
        <button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to Uppercase</button>
         <button className="btn btn-primary mx-2" onClick={handleLoClick}>Convert to Lowercase</button>
    </div>
    <div className='container my-3' style={{color: props.mode ==='white'?'#042743':'white'}}>
        <h1>Your text summary</h1>
        <p>{text.split(" ").length} words and {text.length} charachters</p>
        <p>{0.008 * text.split(" ").length} minutes</p>
        <h3>Preview</h3>
        <p>{text}</p>
    </div>
    </>
   
    
  )
}
