import { useState } from "react"

export default function Chatinput ({message, setmessage}) {
    const [input,setinput] = useState('');

    function handlechanges(event) {
        setinput(event.target.value);
    }

    function submit () {

           let random = Math.random();

        let coin ;
        if (random >= 0 & random < 1/2) {
            coin = 'heads'
        }else if(random >= 1/2 & random < 1){
            coin = 'tails'
        }

        if (input.includes('hello') || input.includes('hi') || input.includes('hey')){
        setmessage([...message, {
            message : input,
            sender : 'user',
            id : crypto.randomUUID()
        }, {
            message : 'hi !! how can i help you ?',
            sender : 'robot',
            id : crypto.randomUUID()
        }]),
        setinput('')
    }else if (input.includes('flip')) {
            setmessage ([...message, {
                message : input,
                sender : 'user',
                id : crypto.randomUUID()
            }, {
                message : `sure you got ${coin}`,
                sender : 'robot' ,
                id : crypto.randomUUID()
            }])
            setinput('')
        }
        else if (input){
            setmessage([...message, {
                message : input,
                sender : 'user',
                id : crypto.randomUUID()
            },{
                message : 'all i can do now is flip a coin andf no deep conversations',
                sender : 'robot',
                id : crypto.randomUUID()
            }])
            setinput('')
        }

     

    }
    return (
        <div className="flex justify-center pt-[2%] ">
        <input type="text" placeholder="Chat with Thinko" value={input} onChange={handlechanges} size={70} className="text-center bg-white text-lg rounded-xl mr-[20px] border-1 py-1 italic"/>
        <button className="w-[10%] h-[5vh] bg-blue-600 text-white font-semibold rounded cursor-pointer 
        duration-250 border-2 hover:text-black hover:bg-transparent hover:border-blue-600 border-transparent hover:text-blue-600"
        onClick={submit}>send message</button>
        </div>
    )
}