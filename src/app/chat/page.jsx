"use client";

import MessageForm from "@/components/MessageForm";
import MessageList from "@/components/MessageList";
import { getMessages } from "@/utils/api-chat";
import { useEffect, useState } from "react";

export default function ChatPage() {
    const [messages, setMessages] = useState([]);
    const [username, setUsername] = useState('');

    async function fetchMessages() {
        const response = await getMessages();
        setMessages(response);
    }

    useEffect(() => {
        setUsername(localStorage.getItem("chatUsername"));

        fetchMessages();
        const interval = setInterval(fetchMessages, 1000);
        
        return () => clearInterval(interval);
    }, [])

    return (
        <>
            <h1>Chat de {username}</h1>
            <MessageList messages={messages}></MessageList>
            <MessageForm onMessageSent={fetchMessages}></MessageForm>
        </>
    )
}
