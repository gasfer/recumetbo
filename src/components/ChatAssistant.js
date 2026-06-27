import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, Trash2 } from 'lucide-react';
import ChatBotService from '../services/ChatBotService.js';

const ChatAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
const initialBotMessage = '🤖 ¡Hola! Soy Chaty, tu asistente virtual de RECUMET ♻️. ¿En qué puedo ayudarte hoy?';
  
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: initialBotMessage,
      isBot: true,
      timestamp: new Date()
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');

  const quickReplies = [
    '¿Qué metales reciclan?',
    'Precios actuales',
    'Servicio de recolección',
    'Certificaciones ambientales'
  ];

  const handleToggleChat = () => {
    if (isOpen) handleClearMessages();
    setIsOpen(!isOpen);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      text: inputMessage,
      isBot: false,
      timestamp: new Date()
    };
    setMessages([...messages, newMessage]);
    setInputMessage('');

    setTimeout(() => {
      const botResponse = getBotResponse(inputMessage);
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleQuickReply = (reply) => {
    const newMessage = {
      id: messages.length + 1,
      text: reply,
      isBot: false,
      timestamp: new Date()
    };
    setMessages([...messages, newMessage]);

    setTimeout(() => {
      const botResponse = getBotResponse(reply);
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (reply) => {
    return {
      id: messages.length + 2,
      text: ChatBotService.getResponse(reply),
      isBot: true,
      timestamp: new Date()
    };
  };

  const handleClearMessages = () => {
    setMessages([
      {
        id: 1,
        text: initialBotMessage,
        isBot: true,
        timestamp: new Date()
      }
    ]);
  };

  return (
    <>
      {/* Botón Chat */}
      <motion.button
        className="fixed bottom-6 right-6 w-16 h-16 bg-[#00B04E] rounded-full shadow-[0_0_20px_rgba(0,176,78,0.5)] flex items-center justify-center text-white z-50 hover:bg-[#1E5B3A] transition-colors"
        onClick={handleToggleChat}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <X className="w-6 h-6 text-white font-bold" />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <MessageCircle className="w-6 h-6 text-white font-bold" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 w-80 h-96 bg-[#121212] border border-[#1E5B3A]/20 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden text-white"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Header */}
            <div className="bg-[#000000] p-4 text-white border-b border-[#1E5B3A]/20 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-slate-900 border border-white/5 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6 text-[#00B04E]" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-sm">Asistente RECUMET</h3>
                  <p className="text-[10px] text-[#00B04E] font-semibold animate-pulse">En línea</p>
                </div>
              </div>
              <button onClick={handleClearMessages} className="p-2 rounded-full hover:bg-white/10" aria-label="Limpiar chat">
                <Trash2 className="w-4.5 h-4.5 text-gray-400 hover:text-red-450 transition" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#121212]">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={`max-w-xs px-4 py-2.5 rounded-2xl text-left ${message.isBot ? 'bg-black/60 border border-[#1E5B3A]/20 text-gray-200' : 'bg-[#00B04E] text-white font-semibold shadow-sm'}`}>
                    <p className="text-xs sm:text-sm" dangerouslySetInnerHTML={{ __html: message.text }}></p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Replies */}
            {messages.length <= 2 && (
              <div className="px-4 pb-3 bg-[#121212]">
                <div className="flex flex-wrap gap-1.5">
                  {quickReplies.map((reply, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleQuickReply(reply)}
                      className="text-[11px] bg-slate-900 hover:bg-[#1E5B3A] border border-[#1E5B3A]/10 text-gray-300 px-2.5 py-1 rounded-full transition-colors duration-200"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {reply}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-[#1E5B3A]/20 bg-[#121212]">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Escribe tu mensaje..."
                  className="flex-1 px-4 py-2 bg-black/40 border border-[#1E5B3A]/20 text-white placeholder-gray-500 rounded-full focus:outline-none focus:ring-2 focus:ring-[#00B04E] text-xs sm:text-sm"
                />
                <motion.button type="submit" className="w-9 h-9 bg-[#00B04E] text-white rounded-full flex items-center justify-center hover:bg-[#1E5B3A] transition-colors duration-200" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} aria-label="Enviar">
                  <Send className="w-4 h-4 text-white" />
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatAssistant;
