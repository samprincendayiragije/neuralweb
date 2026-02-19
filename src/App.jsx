import { useState } from "react"
import Chatinput from "./components/chatinput"
import Convos from "./components/convos"

export default function App () {
    const [array ,setarray] = useState([])
    return(
        <div className="bg-[#070920] h-screen">
            <h1 className="text-center text-3xl animate-pulse italic font-bold text-blue-600 pt-[1%]"><u>Chat with Neural web</u></h1>
            <Chatinput message={array} setmessage = {setarray} />
            <Convos message={array}/>
        </div>
    )
}