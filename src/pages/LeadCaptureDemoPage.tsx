import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Bot, User, Send, CheckCircle, Clock, Star, TrendingUp, Users, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

interface LeadData {
  name: string;
  email: string;
  company: string;
  interest: string;
  budget: string;
  timeline: string;
  score: number;
}

const LeadCaptureDemoPage = () => {
  const [leadStep, setLeadStep] = useState(0);
  const [leadData, setLeadData] = useState<LeadData>({ 
    name: '', 
    email: '', 
    company: '', 
    interest: '', 
    budget: '', 
    timeline: '',
    score: 0
  });
  const [leadMessages, setLeadMessages] = useState<Message[]>([
    { 
      id: '1', 
      sender: 'ai', 
      text: "Hi there! 👋 I'm AllyFlow AI, your intelligent lead qualification assistant. I help businesses like yours capture and qualify high-value prospects automatically. What's your name?", 
      timestamp: new Date() 
    }
  ]);
  const [leadInput, setLeadInput] = useState('');
  const [isLeadComplete, setIsLeadComplete] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [leadMessages]);

  const calculateLeadScore = (data: LeadData) => {
    let score = 0;
    
    // Company size indicators
    if (data.company.toLowerCase().includes('enterprise') || data.company.toLowerCase().includes('corp')) score += 25;
    if (data.company.toLowerCase().includes('startup') || data.company.toLowerCase().includes('small')) score += 15;
    if (data.company.toLowerCase().includes('tech') || data.company.toLowerCase().includes('solutions')) score += 20;
    
    // Budget indicators
    if (data.budget.includes('$10,000+') || data.budget.includes('enterprise')) score += 30;
    if (data.budget.includes('$5,000-$10,000')) score += 25;
    if (data.budget.includes('$1,000-$5,000')) score += 15;
    if (data.budget.includes('$500-$1,000')) score += 10;
    
    // Timeline urgency
    if (data.timeline.includes('immediately') || data.timeline.includes('this month')) score += 25;
    if (data.timeline.includes('next month') || data.timeline.includes('quarter')) score += 20;
    if (data.timeline.includes('6 months')) score += 10;
    
    // Interest level
    if (data.interest.toLowerCase().includes('automation') || data.interest.toLowerCase().includes('ai')) score += 20;
    if (data.interest.toLowerCase().includes('lead') || data.interest.toLowerCase().includes('customer')) score += 15;
    
    return Math.min(score, 100);
  };

  const getLeadPriority = (score: number) => {
    if (score >= 80) return { label: 'Hot Lead 🔥', color: 'text-red-400', bgColor: 'bg-red-500/20' };
    if (score >= 60) return { label: 'Warm Lead ⚡', color: 'text-yellow-400', bgColor: 'bg-yellow-500/20' };
    if (score >= 40) return { label: 'Qualified Lead ✅', color: 'text-green-400', bgColor: 'bg-green-500/20' };
    return { label: 'Cold Lead ❄️', color: 'text-blue-400', bgColor: 'bg-blue-500/20' };
  };

  const handleLeadCapture = (message: string) => {
    // Add user message
    const newMessages = [...leadMessages, { 
      id: Date.now().toString(), 
      sender: 'user' as const, 
      text: message, 
      timestamp: new Date() 
    }];
    setLeadMessages(newMessages);
    setLeadInput('');
    setIsTyping(true);

    // Process the response based on current step
    setTimeout(() => {
      setIsTyping(false);
      let aiResponse = '';
      let nextStep = leadStep;

      switch (leadStep) {
        case 0: // Name
          setLeadData(prev => ({ ...prev, name: message }));
          aiResponse = `Nice to meet you, ${message}! 🤝 I can see you're interested in AI automation solutions. What's your business email address?`;
          nextStep = 1;
          break;
        case 1: // Email
          setLeadData(prev => ({ ...prev, email: message }));
          aiResponse = `Perfect! What company do you work for, ${leadData.name}?`;
          nextStep = 2;
          break;
        case 2: // Company
          setLeadData(prev => ({ ...prev, company: message }));
          aiResponse = `Great! ${message} sounds interesting. What specific area of AI automation are you most interested in exploring? (Lead capture, customer support, appointment scheduling, or something else?)`;
          nextStep = 3;
          break;
        case 3: // Interest
          setLeadData(prev => ({ ...prev, interest: message }));
          aiResponse = `Excellent choice! ${message} is one of our most popular solutions. What's your approximate budget range for implementing AI automation?`;
          nextStep = 4;
          break;
        case 4: // Budget
          setLeadData(prev => ({ ...prev, budget: message }));
          aiResponse = `Thanks for that information. When are you looking to implement this solution?`;
          nextStep = 5;
          break;
        case 5: // Timeline
          const updatedData = { ...leadData, timeline: message };
          const score = calculateLeadScore(updatedData);
          const priority = getLeadPriority(score);
          
          setLeadData(prev => ({ ...prev, timeline: message, score }));
          
          aiResponse = `🎉 Perfect! I've successfully captured and analyzed your information. Here's what happened:

✅ **Lead Qualified & Scored**
📊 Lead Score: ${score}/100 (${priority.label})
👤 Contact: ${leadData.name} from ${updatedData.company}
📧 Email: ${leadData.email}
🎯 Interest: ${updatedData.interest}
💰 Budget: ${updatedData.budget}
⏰ Timeline: ${updatedData.timeline}

🔄 **Automated Actions Completed:**
• Lead synced to CRM (HubSpot)
• Lead score calculated: ${score}/100
• Priority level: ${priority.label}
• Sales team notified
• Follow-up sequence activated
• Meeting invitation sent

Your sales team will contact you within 2 hours for ${priority.label.includes('Hot') ? 'hot leads' : priority.label.includes('Warm') ? 'warm leads' : 'qualified leads'}. 

Is there anything else I can help you with today?`;
          setIsLeadComplete(true);
          break;
        default:
          aiResponse = "Thank you for your interest! Our team will be in touch soon.";
      }

      setLeadMessages(prev => [...prev, { 
        id: (Date.now() + 1).toString(), 
        sender: 'ai', 
        text: aiResponse, 
        timestamp: new Date() 
      }]);
      setLeadStep(nextStep);
    }, 1500 + Math.random() * 1000); // Realistic typing delay
  };

  const resetLeadDemo = () => {
    setLeadStep(0);
    setLeadData({ name: '', email: '', company: '', interest: '', budget: '', timeline: '', score: 0 });
    setLeadMessages([
      { 
        id: '1', 
        sender: 'ai', 
        text: "Hi there! 👋 I'm AllyFlow AI, your intelligent lead qualification assistant. I help businesses like yours capture and qualify high-value prospects automatically. What's your name?", 
        timestamp: new Date() 
      }
    ]);
    setLeadInput('');
    setIsLeadComplete(false);
  };

  const quickResponses = [
    leadStep === 0 ? ["John Smith", "Sarah Johnson", "Mike Chen"] : null,
    leadStep === 1 ? ["john@techcorp.com", "sarah@startup.io", "mike@solutions.com"] : null,
    leadStep === 2 ? ["TechCorp Solutions", "InnovateTech Startup", "Digital Solutions Inc"] : null,
    leadStep === 3 ? ["AI customer support automation", "Lead capture and CRM integration", "Appointment scheduling system"] : null,
    leadStep === 4 ? ["$5,000-$10,000", "$1,000-$5,000", "$10,000+"] : null,
    leadStep === 5 ? ["Within the next month", "This quarter", "Immediately"] : null,
  ].filter(Boolean);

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
            AI Lead Capture & Qualification Demo
          </h1>
          <p className="text-xl text-slate-400">
            Experience how AllyFlow intelligently captures, qualifies, and scores leads automatically
          </p>
        </div>

        {/* Demo Container */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <div className="bg-black rounded-xl shadow-2xl border border-white/20 overflow-hidden">
              <div className="bg-black text-white p-4 border-b border-white/20">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-sm sm:text-base">AllyFlow AI - Lead Qualification Assistant</h3>
                    <p className="text-xs sm:text-sm opacity-90">Intelligent lead capture in action</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-xs sm:text-sm">Online</span>
                  </div>
                </div>
              </div>
              
              <div className="p-3 sm:p-4 lg:p-6 h-80 sm:h-96 flex flex-col bg-black">
                <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                  {leadMessages.map((message) => (
                    <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-3 rounded-lg ${
                        message.sender === 'user'
                          ? 'bg-white text-black'
                          : 'bg-gray-800 text-white border border-gray-600'
                      }`}>
                        <div className="flex items-start space-x-2">
                          {message.sender === 'ai' && <Bot size={14} className="text-white mt-1 flex-shrink-0" />}
                          {message.sender === 'user' && <User size={14} className="text-gray-600 mt-1 flex-shrink-0" />}
                          <div className="flex-1">
                            <div className="text-xs sm:text-sm whitespace-pre-line">{message.text}</div>
                            <div className="text-xs opacity-70 mt-1">
                              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-gray-800 text-white border border-gray-600 p-3 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <Bot size={14} className="text-white" />
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-100"></div>
                            <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-200"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
                
                {/* Quick Responses */}
                {quickResponses.length > 0 && !isLeadComplete && (
                  <div className="mb-4">
                    <p className="text-xs text-gray-400 mb-2 hidden sm:block">Quick responses:</p>
                    <div className="flex flex-wrap gap-2">
                      {quickResponses[0]?.map((response, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleLeadCapture(response)}
                          className="text-xs px-2 sm:px-3 py-1 bg-gray-800 text-gray-300 rounded-full hover:bg-gray-700 transition-colors border border-gray-600 min-h-[32px]"
                        >
                          {response}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                
                {!isLeadComplete ? (
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={leadInput}
                      onChange={(e) => setLeadInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && leadInput.trim()) {
                          handleLeadCapture(leadInput.trim());
                        }
                      }}
                      placeholder="Type your response..."
                      className="flex-1 p-2 sm:p-3 border border-gray-600 rounded-lg bg-gray-800 text-white placeholder-gray-400 text-sm sm:text-base min-h-[44px]"
                      disabled={isTyping}
                    />
                    <button
                      onClick={() => leadInput.trim() && handleLeadCapture(leadInput.trim())}
                      disabled={isTyping || !leadInput.trim()}
                      className="px-3 sm:px-4 py-2 sm:py-3 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-1 disabled:opacity-50 min-h-[44px] min-w-[44px]"
                    >
                      <Send size={14} />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={resetLeadDemo}
                    className="w-full p-2 sm:p-3 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm sm:text-base min-h-[44px]"
                  >
                    Try Again
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Lead Analytics Panel */}
          <div className="space-y-6">
            {/* Lead Score */}
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-slate-700/50">
              <h3 className="text-base sm:text-lg font-bold text-white mb-4 flex items-center justify-center lg:justify-start">
                <Star className="h-5 w-5 mr-2" />
                Lead Score
              </h3>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">{leadData.score}/100</div>
                {leadData.score > 0 && (
                  <div className={`inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getLeadPriority(leadData.score).bgColor} ${getLeadPriority(leadData.score).color}`}>
                    {getLeadPriority(leadData.score).label}
                  </div>
                )}
              </div>
            </div>

            {/* Lead Information */}
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-slate-700/50">
              <h3 className="text-base sm:text-lg font-bold text-white mb-4 text-center lg:text-left">Captured Data</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-slate-300 flex-shrink-0">Name:</span>
                  <span className="text-white font-medium text-right">{leadData.name || '—'}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-slate-300 flex-shrink-0">Email:</span>
                  <span className="text-white font-medium text-right break-all">{leadData.email || '—'}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-slate-300 flex-shrink-0">Company:</span>
                  <span className="text-white font-medium text-right">{leadData.company || '—'}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-slate-300 flex-shrink-0">Interest:</span>
                  <span className="text-white font-medium text-right">{leadData.interest || '—'}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-slate-300 flex-shrink-0">Budget:</span>
                  <span className="text-white font-medium text-right">{leadData.budget || '—'}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-slate-300 flex-shrink-0">Timeline:</span>
                  <span className="text-white font-medium text-right">{leadData.timeline || '—'}</span>
                </div>
              </div>
            </div>

            {/* Automation Status */}
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-slate-700/50">
              <h3 className="text-base sm:text-lg font-bold text-white mb-4 text-center lg:text-left">Automation Status</h3>
              <div className="space-y-3">
                <div className="flex items-center text-sm sm:text-base">
                  <CheckCircle className={`h-4 w-4 mr-2 ${leadData.name ? 'text-green-400' : 'text-gray-500'}`} />
                  <span className={leadData.name ? 'text-white' : 'text-gray-500'}>Lead Captured</span>
                </div>
                <div className="flex items-center text-sm sm:text-base">
                  <CheckCircle className={`h-4 w-4 mr-2 ${leadData.email ? 'text-green-400' : 'text-gray-500'}`} />
                  <span className={leadData.email ? 'text-white' : 'text-gray-500'}>Email Validated</span>
                </div>
                <div className="flex items-center text-sm sm:text-base">
                  <CheckCircle className={`h-4 w-4 mr-2 ${leadData.company ? 'text-green-400' : 'text-gray-500'}`} />
                  <span className={leadData.company ? 'text-white' : 'text-gray-500'}>Company Identified</span>
                </div>
                <div className="flex items-center text-sm sm:text-base">
                  <CheckCircle className={`h-4 w-4 mr-2 ${leadData.score > 0 ? 'text-green-400' : 'text-gray-500'}`} />
                  <span className={leadData.score > 0 ? 'text-white' : 'text-gray-500'}>Lead Scored</span>
                </div>
                <div className="flex items-center text-sm sm:text-base">
                  <CheckCircle className={`h-4 w-4 mr-2 ${isLeadComplete ? 'text-green-400' : 'text-gray-500'}`} />
                  <span className={isLeadComplete ? 'text-white' : 'text-gray-500'}>CRM Synced</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-slate-700/50">
            <div className="flex flex-col sm:flex-row items-center sm:items-start mb-4 text-center sm:text-left">
              <Target className="h-8 w-8 text-white mr-3" />
              <h3 className="text-lg sm:text-xl font-bold text-white">Intelligent Qualification</h3>
            </div>
            <ul className="space-y-2 text-slate-300 text-sm sm:text-base text-center sm:text-left">
              <li>• Smart conversation flow</li>
              <li>• Dynamic lead scoring</li>
              <li>• Budget & timeline qualification</li>
              <li>• Intent recognition</li>
              <li>• Priority classification</li>
            </ul>
          </div>
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-slate-700/50">
            <div className="flex flex-col sm:flex-row items-center sm:items-start mb-4 text-center sm:text-left">
              <TrendingUp className="h-8 w-8 text-white mr-3" />
              <h3 className="text-lg sm:text-xl font-bold text-white">Automated Actions</h3>
            </div>
            <ul className="space-y-2 text-slate-300 text-sm sm:text-base text-center sm:text-left">
              <li>• Real-time CRM sync</li>
              <li>• Sales team notifications</li>
              <li>• Follow-up sequences</li>
              <li>• Meeting scheduling</li>
              <li>• Lead nurturing campaigns</li>
            </ul>
          </div>
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-slate-700/50">
            <div className="flex flex-col sm:flex-row items-center sm:items-start mb-4 text-center sm:text-left">
              <Users className="h-8 w-8 text-white mr-3" />
              <h3 className="text-lg sm:text-xl font-bold text-white">Business Impact</h3>
            </div>
            <ul className="space-y-2 text-slate-300 text-sm sm:text-base text-center sm:text-left">
              <li>• 300% more qualified leads</li>
              <li>• 85% faster qualification</li>
              <li>• 24/7 lead capture</li>
              <li>• Zero manual data entry</li>
              <li>• Higher conversion rates</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
};

export default LeadCaptureDemoPage;