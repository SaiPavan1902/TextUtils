import { useState } from 'react';
import './App.css';
// import About from './Components/About';
import Navbar from './Components/Navbar';
import TextForm from './Components/TextForm';
import Alert from './Components/Alert';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route
// } from "react-router-dom";

function App() {
  const [mode, setMode] = useState('white');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  }

  let toggleMode = () => {
    if (mode === 'white') {
      setMode('dark')
      document.body.style.backgroundColor = '#042743'
      showAlert('Dark Mode Enabled', 'success')
      document.title = 'TextUtils - Dark Mode';
    } else {
      setMode('white')
      document.body.style.backgroundColor = 'white'
      showAlert('Light Mode Enabled', 'success')
      document.title = 'TextUtils - Light Mode';
    }
  }

  return (
    <>
    
        <Navbar
          title="TextUtils"
          aboutText="AboutTextUtils"
          mode={mode}
          toggleMode={toggleMode}
        />
        <Alert alert={alert} />
        <div className="container my-3">
         
            {/* <About /> */}
           <TextForm heading="Enter the text to analyze" mode={mode} />
       
        </div>
  
    </>
  );
}

export default App;
