import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Bot, User, Send, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  ticketId?: string;
}

interface Ticket {
  id: string;
  title: string;
  status: 'open' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  created: Date;
}

const CustomerSupportDemoPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      sender: 'ai', 
      text: "Hi! I'm AllyFlow AI Support Assistant. I can help you with account issues, billing questions, technical problems, and more. How can I assist you today?", 
      timestamp: new Date() 
    }
  ]);
  const [input, setInput] = useState('');
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('password') || lowerMessage.includes('login') || lowerMessage.includes('account')) {
      return `I can help you with account access issues. Here are some quick solutions:

🔐 **Password Reset:**
1. Go to the login page
2. Click "Forgot Password"
3. Enter your email address
4. Check your email for reset instructions

If this doesn't work, I can create a support ticket for our technical team to assist you further. Would you like me to do that?`;
    }
    
    if (lowerMessage.includes('billing') || lowerMessage.includes('payment') || lowerMessage.includes('invoice')) {
      return `I can help with billing questions. Here's what I found:

💳 **Common Billing Solutions:**
• View invoices in your account dashboard
• Update payment methods in Settings > Billing
• Download receipts from the billing history

For specific billing disputes or refund requests, I'll create a priority ticket for our billing team. They typically respond within 2 hours.

Creating ticket now... ✅ Ticket #BIL-2024-001 created and assigned to billing team.`;
    }
    
    if (lowerMessage.includes('bug') || lowerMessage.includes('error') || lowerMessage.includes('not working')) {
      const ticketId = `TECH-2024-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;
      const newTicket: Ticket = {
        id: ticketId,
        title: 'Technical Issue Report',
        status: 'open',
        priority: 'high',
        created: new Date()
      };
      setTickets(prev => [...prev, newTicket]);
      
      return `I understand you're experiencing a technical issue. Let me gather some information and create a support ticket.

🐛 **Technical Issue Reported:**
• Issue: ${userMessage}
• Priority: High
• Ticket ID: ${ticketId}
• Assigned to: Technical Support Team
• Expected response: Within 1 hour

I've also checked our knowledge base and found these potential solutions:
1. Clear your browser cache and cookies
2. Try using an incognito/private browser window
3. Disable browser extensions temporarily

Our technical team has been notified and will investigate immediately. Is there anything else I can help you with?`;
    }
    
    if (lowerMessage.includes('cancel') || lowerMessage.includes('subscription')) {
      return `I can help you with subscription management. Here are your options:

📋 **Subscription Management:**
• Pause subscription: Available in Settings > Subscription
• Downgrade plan: Contact billing team for prorated refund
• Cancel subscription: Can be done immediately with 30-day data retention

⚠️ **Before canceling, consider:**
• You'll lose access to all premium features
• Data will be deleted after 30 days
• No refund for current billing period

Would you like me to create a ticket for our retention team to discuss alternatives, or would you prefer to proceed with cancellation?`;
    }
    
    if (lowerMessage.includes('feature') || lowerMessage.includes('how to') || lowerMessage.includes('tutorial')) {
      return `I can help you learn how to use our features! Here are some popular tutorials:

📚 **Getting Started:**
• Dashboard overview: 5-minute video tutorial
• Setting up your first automation: Step-by-step guide
• Integration setup: Connect your favorite tools

🎯 **Advanced Features:**
• Custom workflows: Build complex automations
• Analytics dashboard: Track your performance
• API documentation: For developers

Would you like me to send you specific tutorial links, or do you have a particular feature you'd like to learn about?`;
    }
    
    return `I understand you're asking about "${userMessage}". Let me search our knowledge base for relevant information...

🔍 **Search Results:**
I found several articles that might help. However, for the most accurate assistance with your specific question, I recommend creating a support ticket.

Would you like me to:
1. Create a support ticket for personalized help
2. Connect you with a live agent (if available)
3. Search for more specific information

Our average response time is under 30 minutes, and customer satisfaction rate is 95%. How would you prefer to proceed?`;
  };

  const handleSendMessage = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const userInput = input;
    setInput('');

    // Simulate AI processing time
    setTimeout(() => {
      const aiResponse = generateAIResponse(userInput);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };

  const quickActions = [
    'I forgot my password',
    'Billing question',
    'Report a bug',
    'How to use features',
    'Cancel subscription'
  ];

  const handleQuickAction = (action: string) => {
    setInput(action);
    setTimeout(() => handleSendMessage(), 100);
  };

  return (
    <main className="min-h-screen bg-black pt-20">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/demos" 
            className="inline-flex items-center text-white hover:text-slate-300 mb-4 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Demos
          </Link>
          <h1 className="text-4xl font-bold text-white mb-4">
            AI Customer Support Demo
          </h1>
          <p className="text-xl text-slate-400">
            Experience how AllyFlow handles customer inquiries and creates tickets automatically
          </p>
        </div>

        {/* Demo Container */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <div className="bg-black rounded-xl shadow-2xl border border-white/20 overflow-hidden">
              <div className="bg-black text-white p-4 border-b border-white/20">
                <h3 className="font-semibold">AllyFlow AI - Customer Support Assistant</h3>
                <p className="text-sm opacity-90">Try asking about common support issues</p>
              </div>
              
              <div className="p-6 h-96 flex flex-col bg-black">
                <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-3 rounded-lg ${
                        message.sender === 'user'
                          ? 'bg-white text-black'
                          : 'bg-gray-800 text-white border border-gray-600'
                      }`}>
                        <div className="flex items-start space-x-2">
                          {message.sender === 'ai' && <Bot size={16} className="text-white mt-1 flex-shrink-0" />}
                          {message.sender === 'user' && <User size={16} className="text-gray-600 mt-1 flex-shrink-0" />}
                          <div className="flex-1">
                            <div className="text-sm whitespace-pre-line">{message.text}</div>
                            <div className="text-xs opacity-70 mt-1">
                              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
                
                {/* Quick Actions */}
                <div className="mb-4">
                  <p className="text-xs text-gray-400 mb-2">Quick actions:</p>
                  <div className="flex flex-wrap gap-2">
                    {quickActions.map((action, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleQuickAction(action)}
                        className="text-xs px-3 py-1 bg-gray-800 text-gray-300 rounded-full hover:bg-gray-700 transition-colors border border-gray-600"
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleSendMessage();
                      }
                    }}
                    placeholder="Type your support question..."
                    className="flex-1 p-3 border border-gray-600 rounded-lg bg-gray-800 text-white placeholder-gray-400"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="px-4 py-3 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-1"
                  >
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Support Dashboard */}
          <div className="space-y-6">
            {/* Stats */}
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
              <h3 className="text-lg font-bold text-white mb-4">Support Metrics</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-300">Response Time</span>
                  <span className="text-white font-medium">{"< 30 sec"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Resolution Rate</span>
                  <span className="text-white font-medium">85%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Satisfaction</span>
                  <span className="text-white font-medium">95%</span>
                </div>
              </div>
            </div>

            {/* Active Tickets */}
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
              <h3 className="text-lg font-bold text-white mb-4">Active Tickets</h3>
              {tickets.length === 0 ? (
                <p className="text-slate-400 text-sm">No tickets created yet. Try reporting a bug or billing issue!</p>
              ) : (
                <div className="space-y-3">
                  {tickets.map((ticket) => (
                    <div key={ticket.id} className="bg-gray-800/50 rounded-lg p-3 border border-gray-600">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white font-medium text-sm">{ticket.id}</span>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          ticket.priority === 'high' ? 'bg-red-500/20 text-red-300' :
                          ticket.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
                          'bg-green-500/20 text-green-300'
                        }`}>
                          {ticket.priority}
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm mb-2">{ticket.title}</p>
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>{ticket.created.toLocaleTimeString()}</span>
                        <div className="flex items-center space-x-1">
                          <Clock size={12} />
                          <span>{ticket.status}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-xl font-bold text-white mb-4">Instant Resolution</h3>
            <ul className="space-y-2 text-slate-300">
              <li>• 85% of issues resolved instantly</li>
              <li>• Knowledge base integration</li>
              <li>• Smart FAQ matching</li>
              <li>• Multi-language support</li>
            </ul>
          </div>
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-xl font-bold text-white mb-4">Smart Ticketing</h3>
            <ul className="space-y-2 text-slate-300">
              <li>• Automatic ticket creation</li>
              <li>• Priority classification</li>
              <li>• Department routing</li>
              <li>• SLA tracking</li>
            </ul>
          </div>
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-xl font-bold text-white mb-4">Business Impact</h3>
            <ul className="space-y-2 text-slate-300">
              <li>• 60% cost reduction</li>
              <li>• 24/7 availability</li>
              <li>• 95% satisfaction rate</li>
              <li>• Seamless escalation</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CustomerSupportDemoPage;