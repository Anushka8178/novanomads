import React, { useState } from 'react';
import './Chatbot.css';

const pairs = [
    [
        /how to become a data scientist|data scientist career|data science path/i,
        ["To become a data scientist, you'll need: 1) Strong foundation in statistics and mathematics, 2) Programming skills (Python/R), 3) Data manipulation and analysis experience, 4) Machine learning knowledge, 5) Domain expertise. Start with online courses in Python, statistics, and machine learning. Build projects with real datasets to showcase your skills!"]
    ],
    [
        /data science skills|what skills for data science/i,
        ["Essential data science skills include: Python/R programming, SQL for databases, statistics and probability, machine learning algorithms, data visualization (matplotlib, seaborn), big data tools (Hadoop, Spark), and domain knowledge. Also important: critical thinking, communication, and business acumen."]
    ],
    [
        /data science courses|learn data science/i,
        ["Great data science learning paths: 1) Coursera's Data Science Specialization, 2) edX MIT Introduction to Data Science, 3) Kaggle Learn modules, 4) Fast.ai Practical Deep Learning, 5) Google's Machine Learning Crash Course. Start with Python basics, then move to pandas, numpy, and scikit-learn."]
    ],
    [
        /how to become a software developer|software engineer career|programming career/i,
        ["To become a software developer: 1) Choose a programming language (Python, JavaScript, Java, C++), 2) Learn data structures and algorithms, 3) Build projects and contribute to open source, 4) Learn version control (Git), 5) Understand software development lifecycle. Start with freeCodeCamp, Codecademy, or The Odin Project!"]
    ],
    [
        /web development|frontend|backend|full stack/i,
        ["Web development paths: Frontend (HTML, CSS, JavaScript, React/Vue), Backend (Node.js, Python/Django, Java/Spring), Full-stack (both). Start with HTML/CSS basics, then JavaScript, then choose a framework. Build projects like personal websites, web apps, or contribute to open source projects."]
    ],
    [
        /career change|switch careers|new career/i,
        ["Career change tips: 1) Assess your transferable skills, 2) Research target industries, 3) Take online courses or certifications, 4) Network in your target field, 5) Start with side projects or freelance work, 6) Consider informational interviews. What field interests you most?"]
    ],
    [
        /job search|find jobs|career opportunities/i,
        ["Job search strategies: 1) Optimize your LinkedIn profile, 2) Build a strong portfolio/GitHub, 3) Network at industry events, 4) Apply to companies directly, 5) Use job boards (Indeed, Glassdoor, AngelList), 6) Consider internships or contract work to gain experience. What type of roles are you targeting?"]
    ],
    [
        /resume|cv|job application/i,
        ["Resume tips: 1) Use action verbs and quantify achievements, 2) Tailor for each job application, 3) Include relevant keywords, 4) Keep it concise (1-2 pages), 5) Include a portfolio link, 6) Proofread carefully. For tech roles, include GitHub, projects, and technical skills prominently."]
    ],
    [
        /my name is (.*)/i,
        ["Hello %1! I'm CareerGuru, your career guidance assistant. I can help with career planning, skill development, job search strategies, and industry insights. What career path interests you?"]
    ],
    [
        /hi|hey|hello/i,
        ["Hello! I'm CareerGuru, here to help with your career journey. I can provide guidance on career paths, skills development, job search, and industry trends. What would you like to know about?"]
    ],
    [
        /what is your name|who are you/i,
        ["I'm CareerGuru, your AI career guidance assistant! I specialize in helping people navigate their career paths, from choosing the right field to developing skills and finding opportunities. How can I help you today?"]
    ],
    [
        /how are you|how are you doing/i,
        ["I'm doing great and ready to help with your career questions! Whether you're just starting out, looking to switch careers, or want to advance in your current field, I'm here to guide you. What's on your mind?"]
    ],
    [
        /(.*) help (.*)/i,
        ["I'm here to help with career guidance! I can assist with: career planning, skill development, job search strategies, industry insights, resume tips, and more. What specific area would you like help with?"]
    ],
    [
        /what can you do|your capabilities/i,
        ["I can help with: 1) Career path guidance (data science, software development, etc.), 2) Skill development recommendations, 3) Job search strategies, 4) Industry insights and trends, 5) Resume and interview tips, 6) Educational resources and courses. What interests you most?"]
    ],
    [
        /(.*) (good|great|well|excellent)/i,
        ["That's wonderful to hear! It sounds like you're making good progress. Keep up the momentum! Is there anything specific about your career development I can help you with?"]
    ],
    [
        /(.*) (bad|not good|terrible|struggling|difficult)/i,
        ["I understand that career development can be challenging. Remember, every expert was once a beginner! What specific challenges are you facing? I'm here to help you work through them step by step."]
    ],
    [
        /thank you|thanks/i,
        ["You're very welcome! I'm glad I could help. Feel free to ask me anything else about your career journey. Good luck with your goals!"]
    ],
    [
        /bye|goodbye|see you/i,
        ["Goodbye! Best of luck with your career journey. Remember, I'm always here when you need career guidance. Take care!"]
    ]
];

const findResponse = (input) => {
  for (const [pattern, responses] of pairs) {
    const match = input.match(pattern);
    if (match) {
      const response = responses[Math.floor(Math.random() * responses.length)];
      return response.replace(/%(\d)/g, (m, num) => match[num]);
    }
  }
  return "I'm here to help with career guidance! You can ask me about: data science, software development, career changes, job search strategies, skills development, or any other career-related questions. What would you like to know?";
};

const Chatbot = () => {
  const [messages, setMessages] = useState([{ sender: 'bot', text: 'Welcome to the Career Recommendation Chatbot! How can I help you today?' }]);
  const [input, setInput] = useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;

    const userMessage = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);

    const botResponse = findResponse(input);
    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: 'bot', text: botResponse }]);
    }, 500);

    setInput('');
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            <p>{msg.text}</p>
          </div>
        ))}
      </div>
      <form onSubmit={handleSendMessage} className="chatbot-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default Chatbot;