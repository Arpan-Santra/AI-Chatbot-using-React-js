import React from "react";
 
import ReactDOM from 'react-dom/client'
import Chatbot from "../Components/Chatbot";
 
 

function APP(){
    return(<>
 <Chatbot></Chatbot>

    </>)
}
ReactDOM.createRoot(document.getElementById('root')).render(<APP></APP>)