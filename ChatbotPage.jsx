import React from 'react';
import Chatbot from '../components/Chatbot';

const ChatbotPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Career Guidance Chatbot
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Ask me anything about career guidance, job opportunities, or skill development!
        </p>
        <Chatbot />
      </div>
    </div>
  );
};

export default ChatbotPage;
