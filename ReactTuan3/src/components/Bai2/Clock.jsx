import { useEffect, useState } from "react";
export default function Clock(){
    const [time, setTime] = useState(new Date())
    useEffect(()=>{
        const intervalId = setInterval(()=>{
            setTime(new Date()),1000
        })
        return () => clearInterval(intervalId);
    },[])

    return(
        <div>
            <h2>Đồng hồ</h2>
            <p>{time.toLocaleTimeString()}</p>
        </div>
    )
}