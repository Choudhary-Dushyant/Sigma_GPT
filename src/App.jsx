import Sidebar from "./components/sidebar/sidebar"
import ChatSection from "./components/chatSection/ChatSection"
import Seperation from "./components/seperation/Seperation"
import { useContext } from "react"
import { dataContext } from "./components/context/UserContext";

function App() {

  return (
    <>
      <Sidebar />
      <Seperation />
      <ChatSection />
    </>
  )
}

export default App
