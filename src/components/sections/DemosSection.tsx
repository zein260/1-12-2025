import React, { useState } from 'react';
import { Bot, Calendar, MessageSquare, Share2, Play, X, Globe } from 'lucide-react';

const DemosSection = () => {
  const [activeDemo, setActiveDemo] = useState<number | null>(null);

  const demos = [
    {
      icon: <Bot className="h-12 w-12 text-white" />,
      name: 'AI Lead Capture Bot',
      summary: 'See how our AI captures and qualifies leads automatically.',
      description: 'Experience intelligent lead qualification and CRM integration in action.',
      demoType: 'lead-capture'
    },
    {
      icon: <MessageSquare className="h-12 w-12 text-white" />,
      name: 'AI Customer Support',
      summary: 'Watch AI resolve customer inquiries instantly.',
      description: 'Discover how our AI handles support tickets and customer questions.',
      demoType: 'customer-support'
    },
    {
      icon: <Calendar className="h-12 w-12 text-white" />,
      name: 'AI Appointment Setter',
      summary: 'Experience seamless appointment scheduling automation.',
      description: 'See intelligent calendar management and booking in real-time.',
      demoType: 'appointment-setter'
    },
    {
      icon: <Share2 className="h-12 w-12 text-white" />,
      name: 'Social Media AI DM Bot',
      summary: 'Explore automated social media engagement.',
      description: 'Watch AI handle Instagram, Facebook, and WhatsApp messages.',
      demoType: 'social-media'
    },
    {
      icon: <Globe className="h-12 w-12 text-white" />,
      name: 'Website Creation',
      summary: 'Custom websites designed according to your specific business needs.',
      description: 'See how we create tailored websites with built-in AI automation.',
      demoType: 'website-creation'
    }
  ];

  const openDemo = (index: number) => {
    setActiveDemo(index);
  };

  const closeDemo = () => {
    setActiveDemo(null);
  };

  const renderDemo = (demoType: string) => {
    switch (demoType) {
      case 'customer-support':
        return (
          <iframe
            srcDoc={`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AllyFlow - AI Customer Support</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: #000000;
            color: #ffffff;
            min-height: 100vh;
            overflow-x: hidden;
        }

        .container {
            max-width: 1400px;
            margin: 0 auto;
            padding: 20px;
            display: grid;
            grid-template-columns: 300px 1fr 400px;
            gap: 30px;
            min-height: 100vh;
        }

        .sidebar {
            background: #111111;
            border-radius: 20px;
            border: 1px solid #333333;
            padding: 25px;
            box-shadow: 0 25px 50px rgba(255, 255, 255, 0.02);
            height: fit-content;
        }

        .company-logo {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 30px;
        }

        .logo-icon {
            width: 35px;
            height: 35px;
            background: #ffffff;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            color: #000000;
            font-size: 16px;
        }

        .company-name {
            font-size: 1.5rem;
            font-weight: 700;
            color: #ffffff;
            letter-spacing: -0.5px;
        }

        .nav-menu {
            list-style: none;
        }

        .nav-item {
            margin-bottom: 10px;
        }

        .nav-link {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 12px 16px;
            color: #cccccc;
            text-decoration: none;
            border-radius: 10px;
            transition: all 0.3s ease;
            cursor: pointer;
        }

        .nav-link:hover, .nav-link.active {
            background: #222222;
            color: #ffffff;
            border: 1px solid #444444;
        }

        .main-panel {
            background: #111111;
            border-radius: 20px;
            border: 1px solid #333333;
            padding: 30px;
            box-shadow: 0 25px 50px rgba(255, 255, 255, 0.02);
        }

        .header {
            text-align: center;
            margin-bottom: 30px;
        }

        .header h1 {
            font-size: 2.2rem;
            color: #ffffff;
            margin-bottom: 10px;
            font-weight: 700;
        }

        .header p {
            color: #888888;
            font-size: 1rem;
        }

        .content-section {
            display: none;
            animation: fadeIn 0.3s ease-out;
        }

        .content-section.active {
            display: block;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .dashboard-stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }

        .stat-card {
            background: #222222;
            border: 1px solid #333333;
            border-radius: 15px;
            padding: 20px;
            text-align: center;
            transition: all 0.3s ease;
        }

        .stat-card:hover {
            background: #333333;
            border-color: #555555;
            transform: translateY(-5px);
        }

        .stat-number {
            font-size: 2rem;
            font-weight: bold;
            color: #ffffff;
            margin-bottom: 5px;
        }

        .stat-label {
            color: #888888;
            font-size: 0.9rem;
        }

        .chat-panel {
            background: #111111;
            border-radius: 20px;
            border: 1px solid #333333;
            display: flex;
            flex-direction: column;
            box-shadow: 0 25px 50px rgba(255, 255, 255, 0.02);
        }

        .chat-header {
            padding: 20px;
            border-bottom: 1px solid #333333;
            text-align: center;
        }

        .chat-header h3 {
            color: #ffffff;
            margin-bottom: 5px;
        }

        .chat-status {
            color: #ffffff;
            font-size: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 5px;
        }

        .status-dot {
            width: 8px;
            height: 8px;
            background: #ffffff;
            border-radius: 50%;
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
        }

        .chat-messages {
            flex: 1;
            padding: 20px;
            overflow-y: auto;
            max-height: 500px;
        }

        .message {
            margin-bottom: 15px;
            animation: fadeIn 0.3s ease-out;
        }

        .message.ai {
            text-align: left;
        }

        .message.user {
            text-align: right;
        }

        .message-content {
            display: inline-block;
            max-width: 80%;
            padding: 12px 16px;
            border-radius: 15px;
            position: relative;
        }

        .message.ai .message-content {
            background: #222222;
            border: 1px solid #444444;
            border-radius: 15px 15px 15px 5px;
            color: #ffffff;
        }

        .message.user .message-content {
            background: #ffffff;
            border: 1px solid #ffffff;
            border-radius: 15px 15px 5px 15px;
            color: #000000;
        }

        .quick-actions {
            display: flex;
            gap: 10px;
            margin-bottom: 15px;
            flex-wrap: wrap;
        }

        .quick-action {
            padding: 8px 16px;
            background: #222222;
            border: 1px solid #444444;
            border-radius: 20px;
            font-size: 12px;
            cursor: pointer;
            transition: all 0.3s ease;
            color: #ffffff;
        }

        .quick-action:hover {
            background: #333333;
            border-color: #666666;
        }

        .chat-input {
            padding: 20px;
            border-top: 1px solid #333333;
        }

        .input-group {
            display: flex;
            gap: 10px;
        }

        .chat-input input {
            flex: 1;
            padding: 12px 16px;
            background: #222222;
            border: 1px solid #444444;
            border-radius: 25px;
            color: #ffffff;
            outline: none;
            transition: all 0.3s ease;
        }

        .chat-input input:focus {
            border-color: #ffffff;
            box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.1);
        }

        .chat-input input::placeholder {
            color: #666666;
        }

        .send-btn {
            width: 45px;
            height: 45px;
            background: #ffffff;
            border: none;
            border-radius: 50%;
            color: #000000;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        }

        .send-btn:hover {
            transform: scale(1.1);
            box-shadow: 0 5px 20px rgba(255, 255, 255, 0.3);
        }

        .allyflow-badge {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #ffffff;
            color: #000000;
            padding: 8px 16px;
            border-radius: 25px;
            font-size: 12px;
            font-weight: 600;
            box-shadow: 0 4px 20px rgba(255, 255, 255, 0.2);
            z-index: 1000;
        }

        @media (max-width: 1024px) {
            .container {
                grid-template-columns: 1fr;
                gap: 20px;
            }
            
            .sidebar {
                order: 3;
            }
            
            .main-panel {
                order: 1;
            }
            
            .chat-panel {
                order: 2;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="sidebar">
            <div class="company-logo">
                <div class="logo-icon">A</div>
                <div class="company-name">AllyFlow</div>
            </div>
            
            <ul class="nav-menu">
                <li class="nav-item">
                    <a href="#" class="nav-link active">
                        📊 Dashboard
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link">
                        📦 Track Orders
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link">
                        👕 Products
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link">
                        📏 Size Guide
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link">
                        🔄 Returns
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link">
                        ❓ FAQ
                    </a>
                </li>
            </ul>
        </div>

        <div class="main-panel">
            <div class="header">
                <h1>Customer Support Center</h1>
                <p>Your AI-powered support assistant</p>
            </div>

            <div class="dashboard-stats">
                <div class="stat-card">
                    <div class="stat-number">24/7</div>
                    <div class="stat-label">Support Available</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">1,247</div>
                    <div class="stat-label">Tickets Resolved</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">98%</div>
                    <div class="stat-label">Customer Satisfaction</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">2.3s</div>
                    <div class="stat-label">Avg Response Time</div>
                </div>
            </div>
        </div>

        <div class="chat-panel">
            <div class="chat-header">
                <h3>AllyFlow AI Assistant</h3>
                <div class="chat-status">
                    <div class="status-dot"></div>
                    Online
                </div>
            </div>
            
            <div class="chat-messages" id="chatMessages">
                <div class="message ai">
                    <div class="message-content">
                        Hello! I'm your AllyFlow AI customer support assistant. I can help you with order tracking, product information, returns, and any other questions. How can I assist you today?
                    </div>
                </div>
            </div>
            
            <div class="quick-actions">
                <div class="quick-action" onclick="quickMessage('Track my order')">Track Order</div>
                <div class="quick-action" onclick="quickMessage('Return policy')">Returns</div>
                <div class="quick-action" onclick="quickMessage('Shipping info')">Shipping</div>
                <div class="quick-action" onclick="quickMessage('Product help')">Product Help</div>
            </div>
            
            <div class="chat-input">
                <div class="input-group">
                    <input type="text" id="messageInput" placeholder="Type your message..." onkeypress="handleKeyPress(event)">
                    <button class="send-btn" onclick="sendMessage()">➤</button>
                </div>
            </div>
        </div>
    </div>

    <div class="allyflow-badge">
        Powered by AllyFlow
    </div>

    <script>
        function addAIMessage(message) {
            const chatMessages = document.getElementById('chatMessages');
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('message', 'ai');
            messageDiv.innerHTML = '<div class="message-content">' + message + '</div>';
            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        function addUserMessage(message) {
            const chatMessages = document.getElementById('chatMessages');
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('message', 'user');
            messageDiv.innerHTML = '<div class="message-content">' + message + '</div>';
            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        function sendMessage() {
            const messageInput = document.getElementById('messageInput');
            const message = messageInput.value.trim();
            
            if (message) {
                addUserMessage(message);
                messageInput.value = '';
                
                setTimeout(() => {
                    generateAIResponse(message);
                }, 1000);
            }
        }
        
        function generateAIResponse(message) {
            const lowerMessage = message.toLowerCase();
            let response = '';
            
            if (lowerMessage.includes('track') || lowerMessage.includes('order')) {
                response = 'I can help you track your order! Please provide your order number or email address, and I\\'ll look up the status for you.';
            } else if (lowerMessage.includes('return') || lowerMessage.includes('refund')) {
                response = 'Our return policy allows returns within 30 days of purchase. Items must be in original condition. I can help you start a return - just provide your order number.';
            } else if (lowerMessage.includes('shipping')) {
                response = 'We offer free standard shipping on orders over $50. Express shipping is available for $9.99. International shipping rates vary by location.';
            } else if (lowerMessage.includes('product') || lowerMessage.includes('help')) {
                response = 'I can help you with product information, sizing, availability, and recommendations. What specific product are you interested in?';
            } else {
                response = 'I understand you\\'re asking about "' + message + '". I\\'m here to help with orders, returns, shipping, and product questions. How can I assist you further?';
            }
            
            addAIMessage(response);
        }
        
        function quickMessage(message) {
            addUserMessage(message);
            setTimeout(() => {
                generateAIResponse(message);
            }, 1000);
        }
        
        function handleKeyPress(event) {
            if (event.key === 'Enter') {
                sendMessage();
            }
        }
    </script>
</body>
</html>`}
            className="w-full h-full border-none"
          />
        );
      case 'appointment-setter':
        return (
          <iframe
            srcDoc={`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AllyFlow - AI Appointment Setter</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: #000000;
            color: #ffffff;
            min-height: 100vh;
            overflow-x: hidden;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
            display: grid;
            grid-template-columns: 1fr 400px;
            gap: 30px;
            min-height: 100vh;
        }

        .main-panel {
            background: #111111;
            border-radius: 20px;
            border: 1px solid #333333;
            padding: 30px;
            box-shadow: 0 25px 50px rgba(255, 255, 255, 0.02);
        }

        .header {
            text-align: center;
            margin-bottom: 40px;
        }

        .company-logo {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            margin-bottom: 20px;
        }

        .logo-icon {
            width: 40px;
            height: 40px;
            background: #ffffff;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            color: #000000;
            font-size: 18px;
        }

        .company-name {
            font-size: 1.8rem;
            font-weight: 700;
            color: #ffffff;
            letter-spacing: -0.5px;
        }

        .header h1 {
            font-size: 2.5rem;
            color: #ffffff;
            margin-bottom: 10px;
            font-weight: 700;
        }

        .header p {
            color: #888888;
            font-size: 1.1rem;
        }

        .calendar-section {
            margin-bottom: 40px;
        }

        .calendar-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }

        .calendar-nav {
            background: #222222;
            border: 1px solid #444444;
            color: #ffffff;
            padding: 8px 16px;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .calendar-nav:hover {
            background: #333333;
            border-color: #666666;
            transform: translateY(-2px);
        }

        .calendar-grid {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 2px;
            margin-bottom: 20px;
        }

        .calendar-day {
            aspect-ratio: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #222222;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
            border: 1px solid #333333;
        }

        .calendar-day:hover {
            background: #333333;
            border-color: #555555;
            transform: scale(1.05);
        }

        .calendar-day.selected {
            background: #ffffff;
            color: #000000;
            border-color: #ffffff;
            box-shadow: 0 4px 20px rgba(255, 255, 255, 0.2);
        }

        .calendar-day.unavailable {
            opacity: 0.3;
            cursor: not-allowed;
        }

        .time-slots {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: 10px;
            margin-bottom: 30px;
        }

        .time-slot {
            padding: 12px 16px;
            background: #222222;
            border: 1px solid #333333;
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.3s ease;
            text-align: center;
            position: relative;
            overflow: hidden;
        }

        .time-slot:hover {
            background: #333333;
            border-color: #555555;
            transform: translateY(-2px);
        }

        .time-slot.selected {
            background: #ffffff;
            border-color: #ffffff;
            color: #000000;
            box-shadow: 0 4px 20px rgba(255, 255, 255, 0.2);
        }

        .appointment-form {
            background: #222222;
            border-radius: 15px;
            padding: 25px;
            margin-bottom: 20px;
            border: 1px solid #333333;
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            display: block;
            margin-bottom: 8px;
            color: #cccccc;
            font-weight: 500;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
            width: 100%;
            padding: 12px 16px;
            background: #111111;
            border: 1px solid #444444;
            border-radius: 8px;
            color: #ffffff;
            font-size: 14px;
            transition: all 0.3s ease;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: #ffffff;
            box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.1);
        }

        .form-group input::placeholder,
        .form-group textarea::placeholder {
            color: #666666;
        }

        .confirm-btn {
            width: 100%;
            padding: 15px;
            background: #ffffff;
            color: #000000;
            border: none;
            border-radius: 10px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .confirm-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 30px rgba(255, 255, 255, 0.3);
        }

        .chat-panel {
            background: #111111;
            border-radius: 20px;
            border: 1px solid #333333;
            display: flex;
            flex-direction: column;
            box-shadow: 0 25px 50px rgba(255, 255, 255, 0.02);
        }

        .chat-header {
            padding: 20px;
            border-bottom: 1px solid #333333;
            text-align: center;
        }

        .chat-header h3 {
            color: #ffffff;
            margin-bottom: 5px;
        }

        .chat-status {
            color: #ffffff;
            font-size: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 5px;
        }

        .status-dot {
            width: 8px;
            height: 8px;
            background: #ffffff;
            border-radius: 50%;
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
        }

        .chat-messages {
            flex: 1;
            padding: 20px;
            overflow-y: auto;
            max-height: 400px;
        }

        .message {
            margin-bottom: 15px;
            animation: fadeIn 0.3s ease-out;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .message.ai {
            text-align: left;
        }

        .message.user {
            text-align: right;
        }

        .message-content {
            display: inline-block;
            max-width: 80%;
            padding: 12px 16px;
            border-radius: 15px;
            position: relative;
        }

        .message.ai .message-content {
            background: #222222;
            border: 1px solid #444444;
            border-radius: 15px 15px 15px 5px;
            color: #ffffff;
        }

        .message.user .message-content {
            background: #ffffff;
            border: 1px solid #ffffff;
            border-radius: 15px 15px 5px 15px;
            color: #000000;
        }

        .chat-input {
            padding: 20px;
            border-top: 1px solid #333333;
        }

        .input-group {
            display: flex;
            gap: 10px;
        }

        .chat-input input {
            flex: 1;
            padding: 12px 16px;
            background: #222222;
            border: 1px solid #444444;
            border-radius: 25px;
            color: #ffffff;
            outline: none;
            transition: all 0.3s ease;
        }

        .chat-input input:focus {
            border-color: #ffffff;
            box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.1);
        }

        .chat-input input::placeholder {
            color: #666666;
        }

        .send-btn {
            width: 45px;
            height: 45px;
            background: #ffffff;
            border: none;
            border-radius: 50%;
            color: #000000;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        }

        .send-btn:hover {
            transform: scale(1.1);
            box-shadow: 0 5px 20px rgba(255, 255, 255, 0.3);
        }

        .quick-actions {
            display: flex;
            gap: 10px;
            margin-bottom: 15px;
            flex-wrap: wrap;
        }

        .quick-action {
            padding: 6px 12px;
            background: #222222;
            border: 1px solid #444444;
            border-radius: 20px;
            font-size: 12px;
            cursor: pointer;
            transition: all 0.3s ease;
            color: #ffffff;
        }

        .quick-action:hover {
            background: #333333;
            border-color: #666666;
        }

        .allyflow-badge {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #ffffff;
            color: #000000;
            padding: 8px 16px;
            border-radius: 25px;
            font-size: 12px;
            font-weight: 600;
            box-shadow: 0 4px 20px rgba(255, 255, 255, 0.2);
            z-index: 1000;
        }

        @media (max-width: 768px) {
            .container {
                grid-template-columns: 1fr;
                gap: 20px;
            }
            
            .header h1 {
                font-size: 2rem;
            }
            
            .time-slots {
                grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="main-panel">
            <div class="header">
                <div class="company-logo">
                    <div class="logo-icon">A</div>
                    <div class="company-name">AllyFlow</div>
                </div>
                <h1>AI Appointment Setter</h1>
                <p>Schedule your appointment with our intelligent assistant</p>
            </div>

            <div class="calendar-section">
                <div class="calendar-header">
                    <button class="calendar-nav" onclick="changeMonth(-1)">◀ Previous</button>
                    <h3 id="currentMonth">December 2024</h3>
                    <button class="calendar-nav" onclick="changeMonth(1)">Next ▶</button>
                </div>
                
                <div class="calendar-grid" id="calendarGrid">
                    <!-- Calendar days will be generated here -->
                </div>

                <div class="time-slots" id="timeSlots">
                    <!-- Time slots will be generated here -->
                </div>
            </div>

            <div class="appointment-form">
                <div class="form-group">
                    <label for="name">Full Name</label>
                    <input type="text" id="name" placeholder="Enter your full name">
                </div>
                
                <div class="form-group">
                    <label for="email">Email Address</label>
                    <input type="email" id="email" placeholder="Enter your email">
                </div>
                
                <div class="form-group">
                    <label for="phone">Phone Number</label>
                    <input type="tel" id="phone" placeholder="Enter your phone number">
                </div>
                
                <div class="form-group">
                    <label for="service">Service Type</label>
                    <select id="service">
                        <option value="">Select a service</option>
                        <option value="consultation">Consultation</option>
                        <option value="follow-up">Follow-up</option>
                        <option value="assessment">Assessment</option>
                        <option value="treatment">Treatment</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label for="notes">Additional Notes</label>
                    <textarea id="notes" rows="3" placeholder="Any specific requirements or notes..."></textarea>
                </div>
                
                <button class="confirm-btn" onclick="confirmAppointment()">Confirm Appointment</button>
            </div>
        </div>

        <div class="chat-panel">
            <div class="chat-header">
                <h3>AllyFlow AI Assistant</h3>
                <div class="chat-status">
                    <div class="status-dot"></div>
                    Online
                </div>
            </div>
            
            <div class="chat-messages" id="chatMessages">
                <div class="message ai">
                    <div class="message-content">
                        Hi! I'm your AllyFlow AI appointment assistant. I can help you schedule appointments, answer questions about our services, and guide you through the booking process. How can I assist you today?
                    </div>
                </div>
            </div>
            
            <div class="quick-actions">
                <div class="quick-action" onclick="quickMessage('What services do you offer?')">Services</div>
                <div class="quick-action" onclick="quickMessage('What are your hours?')">Hours</div>
                <div class="quick-action" onclick="quickMessage('Cancel appointment')">Cancel</div>
                <div class="quick-action" onclick="quickMessage('Reschedule')">Reschedule</div>
            </div>
            
            <div class="chat-input">
                <div class="input-group">
                    <input type="text" id="messageInput" placeholder="Type your message..." onkeypress="handleKeyPress(event)">
                    <button class="send-btn" onclick="sendMessage()">➤</button>
                </div>
            </div>
        </div>
    </div>

    <div class="allyflow-badge">
        Powered by AllyFlow
    </div>

    <script>
        let currentDate = new Date();
        let selectedDate = null;
        let selectedTime = null;
        
        const timeSlots = [
            '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
            '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
            '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
        ];

        function generateCalendar() {
            const calendarGrid = document.getElementById('calendarGrid');
            const monthYear = document.getElementById('currentMonth');
            
            const year = currentDate.getFullYear();
            const month = currentDate.getMonth();
            
            monthYear.textContent = new Date(year, month).toLocaleDateString('en-US', {
                month: 'long',
                year: 'numeric'
            });
            
            calendarGrid.innerHTML = '';
            
            // Add day headers
            const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            dayHeaders.forEach(day => {
                const dayHeader = document.createElement('div');
                dayHeader.textContent = day;
                dayHeader.style.fontWeight = 'bold';
                dayHeader.style.color = '#888888';
                dayHeader.style.textAlign = 'center';
                dayHeader.style.padding = '10px';
                calendarGrid.appendChild(dayHeader);
            });
            
            const firstDay = new Date(year, month, 1).getDay();
            const daysInMonth = new Date(year, month + 1, 0).getDate();
            const today = new Date();
            
            // Add empty cells for days before the first day of the month
            for (let i = 0; i < firstDay; i++) {
                const emptyDay = document.createElement('div');
                emptyDay.classList.add('calendar-day');
                calendarGrid.appendChild(emptyDay);
            }
            
            // Add days of the month
            for (let day = 1; day <= daysInMonth; day++) {
                const dayElement = document.createElement('div');
                dayElement.classList.add('calendar-day');
                dayElement.textContent = day;
                
                const dayDate = new Date(year, month, day);
                
                // Disable past dates
                if (dayDate < today.setHours(0, 0, 0, 0)) {
                    dayElement.classList.add('unavailable');
                } else {
                    dayElement.addEventListener('click', () => selectDate(dayDate, dayElement));
                }
                
                calendarGrid.appendChild(dayElement);
            }
        }
        
        function selectDate(date, element) {
            document.querySelectorAll('.calendar-day').forEach(day => {
                day.classList.remove('selected');
            });
            
            element.classList.add('selected');
            selectedDate = date;
            generateTimeSlots();
            
            addAIMessage('Great! You\\'ve selected ' + date.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }) + '. Please choose a time slot.');
        }
        
        function generateTimeSlots() {
            const timeSlotsContainer = document.getElementById('timeSlots');
            timeSlotsContainer.innerHTML = '';
            
            timeSlots.forEach(time => {
                const timeSlot = document.createElement('div');
                timeSlot.classList.add('time-slot');
                timeSlot.textContent = time;
                
                // Randomly make some slots unavailable for demo
                if (Math.random() > 0.7) {
                    timeSlot.style.opacity = '0.3';
                    timeSlot.style.cursor = 'not-allowed';
                    timeSlot.innerHTML = time + '<br><small>Booked</small>';
                } else {
                    timeSlot.addEventListener('click', () => selectTime(time, timeSlot));
                }
                
                timeSlotsContainer.appendChild(timeSlot);
            });
        }
        
        function selectTime(time, element) {
            document.querySelectorAll('.time-slot').forEach(slot => {
                slot.classList.remove('selected');
            });
            
            element.classList.add('selected');
            selectedTime = time;
            
            addAIMessage('Perfect! You\\'ve selected ' + time + '. Please fill out the appointment form to complete your booking.');
        }
        
        function changeMonth(direction) {
            currentDate.setMonth(currentDate.getMonth() + direction);
            generateCalendar();
        }
        
        function confirmAppointment() {
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const notes = document.getElementById('notes').value;
            
            if (!name || !email || !phone || !service || !selectedDate || !selectedTime) {
                addAIMessage('Please fill in all required fields and select a date and time.');
                return;
            }
            
            // Simulate booking confirmation
            setTimeout(() => {
                addAIMessage('✅ Appointment confirmed through AllyFlow! Here are your details:\\n\\n📅 Date: ' + selectedDate.toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                }) + '\\n⏰ Time: ' + selectedTime + '\\n👤 Name: ' + name + '\\n📧 Email: ' + email + '\\n📞 Phone: ' + phone + '\\n🔧 Service: ' + service + '\\n\\nA confirmation email has been sent to ' + email + '. Thank you for choosing AllyFlow! Is there anything else I can help you with?');
            }, 1000);
        }
        
        function addAIMessage(message) {
            const chatMessages = document.getElementById('chatMessages');
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('message', 'ai');
            messageDiv.innerHTML = '<div class="message-content">' + message + '</div>';
            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        function addUserMessage(message) {
            const chatMessages = document.getElementById('chatMessages');
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('message', 'user');
            messageDiv.innerHTML = '<div class="message-content">' + message + '</div>';
            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        function sendMessage() {
            const messageInput = document.getElementById('messageInput');
            const message = messageInput.value.trim();
            
            if (message) {
                addUserMessage(message);
                messageInput.value = '';
                
                // Simulate AI response
                setTimeout(() => {
                    generateAIResponse(message);
                }, 1000);
            }
        }
        
        function generateAIResponse(message) {
            const lowerMessage = message.toLowerCase();
            let response = '';
            
            if (lowerMessage.includes('service') || lowerMessage.includes('what do you offer')) {
                response = 'AllyFlow offers various services including consultations, follow-ups, assessments, and treatments. You can select the service type in the appointment form above.';
            } else if (lowerMessage.includes('hour') || lowerMessage.includes('time')) {
                response = 'Our office hours are Monday to Friday, 9:00 AM to 5:00 PM. Weekend appointments may be available upon request through AllyFlow.';
            } else if (lowerMessage.includes('cancel')) {
                response = 'To cancel an appointment through AllyFlow, please provide your booking reference number or email address used for the original booking.';
            } else if (lowerMessage.includes('reschedule')) {
                response = 'I can help you reschedule your appointment with AllyFlow. Please select a new date and time from the calendar above, and I\\'ll update your booking.';
            } else if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
                response = 'Pricing varies by service type. Consultation fees start at $100, follow-ups at $75. I can provide specific pricing once you select a service.';
            } else if (lowerMessage.includes('allyflow')) {
                response = 'AllyFlow is designed to streamline your appointment booking experience with intelligent automation. We make scheduling simple and efficient for both you and your service providers.';
            } else {
                response = 'I understand you\\'re asking about "' + message + '". I\\'m here to help with appointment scheduling through AllyFlow. You can ask me about our services, hours, or use the calendar above to book an appointment.';
            }
            
            addAIMessage(response);
        }
        
        function quickMessage(message) {
            addUserMessage(message);
            setTimeout(() => {
                generateAIResponse(message);
            }, 1000);
        }
        
        function handleKeyPress(event) {
            if (event.key === 'Enter') {
                sendMessage();
            }
        }
        
        // Initialize calendar on page load
        document.addEventListener('DOMContentLoaded', function() {
            generateCalendar();
        });
    </script>
</body>
</html>`}
            className="w-full h-full border-none"
          />
        );
      default:
        return (
          <div className="flex items-center justify-center h-96 bg-white/5 rounded-lg">
            <p className="text-white text-lg">Demo coming soon...</p>
          </div>
        );
    }
  };

  return (
    <section className="section bg-primary-bg">
      <div className="container-custom">
        <div className="section-title">
          <h2 className="text-slate-100 text-5xl md:text-6xl font-bold">Experience AllyFlow in Action</h2>
          <p className="text-xl md:text-2xl text-slate-400 mt-6 max-w-4xl mx-auto leading-relaxed">
            See how our AI solutions work in real-time with interactive demonstrations of each service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mt-12 sm:mt-16">
          {demos.map((demo, index) => (
            <div key={index} className="card p-4 sm:p-6 lg:p-8">
              <div className="flex flex-col sm:flex-row items-center sm:items-start mb-4 sm:mb-6 text-center sm:text-left">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-3 sm:mb-0 sm:mr-4 flex-shrink-0">
                  {demo.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-100 mb-2">{demo.name}</h3>
                  <p className="text-sm sm:text-base text-slate-400">{demo.summary}</p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-400 mb-4 sm:mb-6 text-center sm:text-left">{demo.description}</p>

              {demo.demoType === 'website-creation' ? (
                <div className="w-full text-center">
                  <p className="text-sm sm:text-base text-slate-300 font-medium">We design according to your needs</p>
                </div>
              ) : (
                <button
                  onClick={() => openDemo(index)}
                  className="w-full flex items-center justify-center btn-primary px-4 sm:px-6 py-3 text-sm sm:text-base"
                >
                  <Play className="mr-2 h-5 w-5" />
                  See Demo
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Demo Modal */}
        {activeDemo !== null && (
          <div className="fixed inset-0 bg-primary-bg/80 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4">
            <div className="bg-primary-bg border border-primary-border rounded-2xl w-full max-w-7xl h-[95vh] sm:h-[90vh] relative">
              <div className="flex items-center justify-between p-4 sm:p-6 border-b border-primary-border">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-100">{demos[activeDemo].name}</h3>
                <button
                  onClick={closeDemo}
                  className="text-slate-100 hover:text-slate-400 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="h-[calc(100%-60px)] sm:h-[calc(100%-80px)]">
                {renderDemo(demos[activeDemo].demoType)}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DemosSection;