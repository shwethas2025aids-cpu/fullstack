import {useEffect, useState} from 'react';
import socket from './socket';
import { Button } from './components/ui/button';


const SendMessage=()=>{
    const [message,setMessage]=useState("")//send
    const [messages,setMessages]=useState([])//receive

    useEffect(()=>{
        socket.connect()
        const handleMessage=(data)=>{
            setMessages((prev)=>[...prev,data])
        }
        socket.on('receive_message',handleMessage)
        return ()=>{
            socket.off('receive_message',handleMessage)
            socket.disconnect()
        }

    },[])
    const sendMessages=()=>{
        if(!message.trim()) return;
        socket.emit('send_message',message)
        setMessage("")
    }

    return (
    <div>
        <h1> Socket Message </h1>
        <input value={message} onChange={(e)=>setMessage(e.target.value)} placeholder="Enter msg"/>
        <Button onClick={sendMessages}>Send Message</Button>
        <div className="my-5">
            {messages.map((msg, index) => (

                <p key={index}>{msg}</p>
            ))}
        </div>
    </div>
);
}
export default SendMessage;