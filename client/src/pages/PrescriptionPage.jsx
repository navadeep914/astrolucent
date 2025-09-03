import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { UploadCloud, Bot, User, Send, Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import ReactMarkdown from 'react-markdown';
import './PrescriptionPage.css'; // Import new CSS

// Helper function to convert a file to a base64 string
const toBase64 = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result.split(',')[1]); // Get only the base64 part
    reader.onerror = reject;
});

const PrescriptionPage = () => {
    const [file, setFile] = useState(null);
    const [imageBase64, setImageBase64] = useState('');
    const [mimeType, setMimeType] = useState('');
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isAnalyzed, setIsAnalyzed] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    // Automatically scroll when new messages are added
    useEffect(scrollToBottom, [messages]);

    const handleFileChange = async (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setMimeType(selectedFile.type);
            const b64 = await toBase64(selectedFile);
            setImageBase64(b64);
            setIsAnalyzed(false); // Reset analysis state for new file
            setMessages([]);
        }
    };

    const handleInitialAnalysis = async () => {
        if (!file) {
            toast.error("Please select a prescription image first.");
            return;
        }
        setIsLoading(true);
        const token = localStorage.getItem('userToken');

        try {
            const response = await axios.post('/api/prescription/chat', 
                { imageBase64, mimeType, history: [] },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMessages([{ sender: 'ai', text: response.data.reply }]);
            setIsAnalyzed(true);
        } catch (error) {
            toast.error("Failed to analyze prescription.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessageText = input;
        const newMessages = [...messages, { sender: 'user', text: userMessageText }];
        setMessages(newMessages);
        setInput('');
        setIsLoading(true);
        const token = localStorage.getItem('userToken');

        // Format the entire conversation history for the AI model
        const history = newMessages.map(msg => ({
            role: msg.sender === 'ai' ? 'model' : 'user',
            parts: [{ text: msg.text }]
        }));

        try {
            const response = await axios.post('/api/prescription/chat', 
                { imageBase64, mimeType, history },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMessages([...newMessages, { sender: 'ai', text: response.data.reply }]);
        } catch (error) {
            toast.error("Error communicating with AI.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="page-layout">
            <div className="analysis-panel">
                <div className="analysis-header">
                    <h2 className="analysis-title">Prescription Analyzer</h2>
                    <input type="file" id="prescription-upload" className="hidden" onChange={handleFileChange} accept="image/*" />
                    <label htmlFor="prescription-upload" className="upload-label">
                        <UploadCloud size={32} className="text-gray-500" />
                        <span className="upload-label-text">{file ? `Selected: ${file.name}` : "Select Prescription Image"}</span>
                    </label>
                    <button onClick={handleInitialAnalysis} disabled={isLoading || !file} className="analyze-button">
                        {isLoading && !isAnalyzed ? <Loader2 className="animate-spin" /> : null}
                        {isLoading && !isAnalyzed ? "Analyzing..." : "Analyze Prescription"}
                    </button>
                </div>
                <div className="analysis-content">
                    {messages.length === 0 && !isLoading && <p className="text-slate-400 text-center">Your AI analysis and chat will appear here.</p>}
                    {messages.length > 0 && messages[0].sender === 'ai' && (
                        <ReactMarkdown className="prose prose-invert max-w-none">{messages[0].text}</ReactMarkdown>
                    )}
                </div>
            </div>

            {isAnalyzed && (
                <div className="chat-panel">
                    <div className="message-list">
                        {/* We slice(1) because the first message is the main analysis */}
                        {messages.slice(1).map((msg, index) => (
                            <div key={index} className={`message-wrapper ${msg.sender}`}>
                                <div className="icon-wrapper">{msg.sender === 'user' ? <User /> : <Bot />}</div>
                                <div className="message-bubble">
                                    <ReactMarkdown className="prose prose-invert max-w-none">{msg.text}</ReactMarkdown>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="message-wrapper ai">
                                <div className="icon-wrapper"><Loader2 className="animate-spin" /></div>
                                <div className="message-bubble loading-dots"><span></span><span></span><span></span></div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                    <form onSubmit={handleSendMessage} className="chat-form">
                        <input 
                            type="text" 
                            value={input} 
                            onChange={(e) => setInput(e.target.value)} 
                            placeholder="Ask a follow-up question..." 
                            className="chat-input" 
                            disabled={isLoading} 
                        />
                        <button type="submit" className="send-button" disabled={isLoading}><Send /></button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default PrescriptionPage;