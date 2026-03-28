import React, { useEffect, useState, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { Send, Mic, PhoneCall, UserCheck, MessageCircle } from 'lucide-react';

export default function ChatInterface() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = io(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000', {
      transports: ['websocket'],
    });
    setSocket(s);

    s.on('message', (msg) => {
      setMessages((prev) => [...prev, { text: msg, sender: 'other' }]);
    });

    return () => {
      s.disconnect();
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim() || !socket) return;
    socket.emit('message', input);
    setMessages((prev) => [...prev, { text: input, sender: 'me' }]);
    setInput('');
  };

  const handleVoiceInput = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.onresult = (event: any) => {
        setInput(event.results[0][0].transcript);
      };
      recognition.start();
    } else {
      alert("Voice recognition not supported in this browser.");
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-gray-100">
      <div className="bg-green-600 p-5 text-white flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/20 rounded-full">
            <UserCheck className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Expert Advice</h2>
            <p className="text-sm opacity-90 font-medium">Online now</p>
          </div>
        </div>
        <PhoneCall className="w-8 h-8 hover:scale-110 active:scale-90 transition-transform cursor-pointer" />
      </div>

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4 bg-gray-50/50">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-4 opacity-75">
            <MessageCircle className="w-16 h-16" />
            <p className="font-medium text-lg">Ask any question to our agronomist</p>
          </div>
        )}
        {messages.map((msg, idx) => (
          <div key={idx} className={`max-w-[85%] p-4 rounded-2xl text-lg font-medium shadow-sm transition-all animate-fade-in ${
            msg.sender === 'me' ? 'bg-green-600 text-white self-end rounded-br-none' : 'bg-white text-gray-800 self-start border border-gray-100 rounded-bl-none'
          }`}>
            {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-gray-100 flex gap-3 items-center shadow-lg">
        <button
          onClick={handleVoiceInput}
          className="p-4 bg-gray-100 text-gray-600 rounded-2xl hover:bg-gray-200 active:scale-90 transition-all shadow-inner"
        >
          <Mic className="w-8 h-8" />
        </button>
        <input
          type="text"
          placeholder="Type your message..."
          className="flex-1 bg-gray-100 p-4 rounded-2xl border-2 border-transparent focus:border-green-500 transition-all text-lg shadow-inner"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="p-4 bg-green-600 text-white rounded-2xl hover:bg-green-700 active:scale-90 transition-all shadow-md"
        >
          <Send className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
}
