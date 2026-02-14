import axios from 'axios'
import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
// AIzaSyDFbU2eMW9nCqcsHfnfRLW-dfviDgMLPl4
//https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=AIzaSyDFbU2eMW9nCqcsHfnfRLW-dfviDgMLPl4
function Chatbot() {
 const[qns,Setqns]=useState('')
 const[ans,Setans]=useState('')
 
async function Generateans(){
    Setans('loading')
    const responce = await axios({
        url:"https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=AIzaSyDFbU2eMW9nCqcsHfnfRLW-dfviDgMLPl4",
        method:"post",
        data:{
              "contents": [
      {
        "parts": [
          {
            "text":`${qns}`
          }
        ]
    }]
        }
    })
     Setans(responce['data']['candidates'][0]['content']['parts'][0]['text']);
    
 }
    return (
        <>
   <div className="chat-container">
  <h1 className="title">Ask Me</h1>

  <div className="chat-box">
    <div className="message user">
      {qns}
    </div>

    <div className="message bot">
      {ans}
    </div>
  </div>

  <div className="input-area">
    <textarea
      
      onChange={(e) => Setqns(e.target.value)}
      className="qns"
      placeholder="Type your message..."
    ></textarea>

    <button type='submit' className="btn" onClick={Generateans}>
      Send
    </button>
  </div>
</div>


            

        </>
    )
}

export default Chatbot
