import React from "react";
import { useContext } from "react";
import { dataContext } from "../context/UserContext";
import "./chatSection.css";
import Darkmode from "../darkmode/Darkmode";
import { LuSendHorizontal } from "react-icons/lu";
import user from "../../assets/user.png"
import ai from "../../assets/ai.png"

function ChatSection() {
    let { sent, input, setInput, showResult, resultData, recentPrompt, loading } = useContext(dataContext);
  return (
    <div className="chatSection">
      <div className="topsection">
        {!showResult?<div className="headings">
          <span>Hello Dushyant</span>
          <span>I'm Your Assistant</span>
          <span>What can i help you?</span>
        </div>:<div className="result">
          <div className="userbox">
            <img src={user} alt="" width="60"/>
            <p>{recentPrompt}</p>
          </div>
          <div className="aibox">
            <img src={ai} alt="" width="60"/>
            {loading?<div className="loader">
              <hr />
              <hr />
              <hr />
            </div>:<p>{resultData}</p>}
          </div>
          </div>}
      
      </div>
      <div className="bottomsection">
        <input onChange={(e) => setInput(e.target.value)} type="text" placeholder="Enter a prompot" value={input}/>
        {input?<button id="sentbtn" onClick={() => {
            sent(input)
        }}><LuSendHorizontal /></button>:null}
        <Darkmode />
      </div>
    </div>
  );
}

export default ChatSection;
