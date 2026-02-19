export default function Convos ({message}) {
    return(
        <div className="mt-[2%] w-[70%] h-[75vh] overflow-scroll scrollbar-hide m-auto border-3 rounded-4xl border-blue-900 pt-[4%]">
        {
            message.map ( loop => {
                return(
                    <div className="flex items-center justify-center py-[20px]" key={loop.id}>
                            {loop.sender === 'robot' && 

                                <div className="flex w-[90%] ">
                                <img src="/robot.png"  width={40}/>

                                 <h1 className="px-[20px] mx-[10px] py-2 bg-blue-600 italic font-semibold rounded-full text-white">{loop.message}</h1>
 
                                </div>
                                
                                }
                            
                            {loop.sender === 'user' && 

                            <div className="flex w-full mr-[5%] justify-end">

                            <div className="px-[20px] mx-[10px] py-2 bg-blue-500 italic font-semibold rounded-full text-white">{loop.message}</div>
                            
                            <img src="/image.png" width={40}/>

                            </div>

                            }
                    </div>
                )
            })
        }
        </div>
    )
}