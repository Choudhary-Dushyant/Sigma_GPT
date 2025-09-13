import React, { createContext, useState } from "react";
import run from "../../../gemini.js";

export const dataContext = createContext();

function UserContext({ children }) {
    const [input, setInput]= useState("");
    const [showResult, setShowResult] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resultData, setResultData] = useState(null);
    const [recentPrompt, setRecentPrompt] = useState("");
    const [prevPrompt, setPrevPrompt] = useState([]);

  async function newChat() {
    setShowResult(false)
    setLoading(false)
  }

    async function sent (input) {
      setResultData("");
      setShowResult(true);
      setRecentPrompt(input);
      setLoading(true);
      setPrevPrompt(prev=> [...prev, input]);
      let response = await run(input);
      setResultData(response.split("**") && response.split("*"));
      setLoading(false);
      setInput("");
    }
    const data = {
        input,
        setInput,
        sent,
        showResult,
        setShowResult,
        loading,
        setLoading,
        resultData,
        setResultData,
        recentPrompt,
        setRecentPrompt,
        prevPrompt,
        setPrevPrompt,
        newChat,
    }
  return (
    <>
      <dataContext.Provider value={data}>
        {children}
      </dataContext.Provider>
    </>
  );
}

export default UserContext;
