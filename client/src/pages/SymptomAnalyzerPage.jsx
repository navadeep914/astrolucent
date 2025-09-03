import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Bot, User, Send } from 'lucide-react';
import { toast } from 'react-hot-toast';
import './SymptomAnalyzerPage.css'; // Import the new CSS

const SymptomAnalyzerPage = () => {
    // State to hold all chat messages
    const [messages, setMessages] = useState([
        { sender: 'ai', text: 'Hello! I am HandsDocAI. Please describe your symptoms in plain English, and I will analyze them.' }
    ]);
    // State for the user's current input
    const [input, setInput] = useState('');
    // State to show a loading indicator while the AI is "thinking"
    const [isLoading, setIsLoading] = useState(false);
    // Ref to automatically scroll to the bottom of the chat
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    // This effect runs every time the messages array changes
    useEffect(scrollToBottom, [messages]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            // IMPORTANT: Replace this with your actual authentication logic.
            // After a user logs in, you should store their JWT in localStorage.
            const token = localStorage.getItem('userToken'); 
            
            if (!token) {
                toast.error("You must be logged in to chat.");
                throw new Error("User not authenticated");
            }

            // Send the user's message to your backend API
            const response = await axios.post('/api/chat', 
                { message: input },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            // Add the AI's reply to the chat
            const aiMessage = { sender: 'ai', text: response.data.reply };
            setMessages(prev => [...prev, aiMessage]);

        } catch (error) {
            const errorMessage = error.response?.data?.message || "Couldn't connect to the AI. Please try again.";
            toast.error(errorMessage);
            setMessages(prev => [...prev, { sender: 'ai', text: 'Sorry, I ran into an error. Please try again later.' }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="chat-container">
            <div className="message-list">
                {messages.map((msg, index) => (
                    <div key={index} className={`message-wrapper ${msg.sender}`}>
                        <div className="icon-wrapper">
                            {msg.sender === 'user' ? <User size={24} /> : <Bot size={24} />}
                        </div>
                        <div className="message-bubble">
                            <p>{msg.text}</p>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="message-wrapper ai">
                        <div className="icon-wrapper">
                            <Bot size={24} />
                        </div>
                        <div className="message-bubble loading-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <form onSubmit={handleSendMessage} className="chat-form">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="e.g., 'I have a sharp headache on my left side...'"
                    className="chat-input"
                    disabled={isLoading}
                />
                <button type="submit" className="send-button" disabled={isLoading}>
                    <Send size={20} />
                </button>
            </form>
        </div>
    );
};

export default SymptomAnalyzerPage;