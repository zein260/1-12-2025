import React, { useState } from 'react';
import { MessageSquare, Users, Clock, TrendingUp, Eye, Reply } from 'lucide-react';

interface ChatSession {
  id: string;
  visitorId: string;
  startTime: Date;
  lastMessage: Date;
  messageCount: number;
  status: 'active' | 'resolved' | 'pending';
  lastUserMessage: string;
  visitorInfo: {
    location: string;
    device: string;
    page: string;
  };
}

interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai' | 'agent';
  timestamp: Date;
  sessionId: string;
}

const mockSessions: ChatSession[] = [
  {
    id: '1',
    visitorId: 'visitor_123',
    startTime: new Date(Date.now() - 1000 * 60 * 15),
    lastMessage: new Date(Date.now() - 1000 * 60 * 2),
    messageCount: 8,
    status: 'active',
    lastUserMessage: 'Can you tell me more about your pricing plans?',
    visitorInfo: {
      location: 'New York, US',
      device: 'Desktop',
      page: '/pricing'
    }
  },
  {
    id: '2',
    visitorId: 'visitor_456',
    startTime: new Date(Date.now() - 1000 * 60 * 45),
    lastMessage: new Date(Date.now() - 1000 * 60 * 10),
    messageCount: 12,
    status: 'pending',
    lastUserMessage: 'I need help with CRM integration',
    visitorInfo: {
      location: 'London, UK',
      device: 'Mobile',
      page: '/services'
    }
  },
  {
    id: '3',
    visitorId: 'visitor_789',
    startTime: new Date(Date.now() - 1000 * 60 * 120),
    lastMessage: new Date(Date.now() - 1000 * 60 * 60),
    messageCount: 6,
    status: 'resolved',
    lastUserMessage: 'Thank you for the information!',
    visitorInfo: {
      location: 'Toronto, CA',
      device: 'Tablet',
      page: '/contact'
    }
  }
];

const mockMessages: ChatMessage[] = [
  {
    id: '1',
    text: "Hi! I'm AllyBot, your AI assistant. How can I help you today?",
    sender: 'ai',
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    sessionId: '1'
  },
  {
    id: '2',
    text: 'Hi, I\'m interested in your automation services',
    sender: 'user',
    timestamp: new Date(Date.now() - 1000 * 60 * 14),
    sessionId: '1'
  },
  {
    id: '3',
    text: 'Great! We specialize in AI business automation including lead capture, CRM integration, customer support, and appointment scheduling. Which area interests you most?',
    sender: 'ai',
    timestamp: new Date(Date.now() - 1000 * 60 * 13),
    sessionId: '1'
  },
  {
    id: '4',
    text: 'Can you tell me more about your pricing plans?',
    sender: 'user',
    timestamp: new Date(Date.now() - 1000 * 60 * 2),
    sessionId: '1'
  }
];

const ChatManagement = () => {
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [replyMessage, setReplyMessage] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'resolved': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const selectedSessionData = mockSessions.find(s => s.id === selectedSession);
  const sessionMessages = mockMessages.filter(m => m.sessionId === selectedSession);

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="container-custom py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            AI Customer Service Management
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Monitor and manage AI chat interactions with website visitors
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: <MessageSquare className="h-6 w-6" />, label: 'Total Chats', value: '1,247', change: '+12%' },
            { icon: <Users className="h-6 w-6" />, label: 'Active Sessions', value: '23', change: '+5%' },
            { icon: <Clock className="h-6 w-6" />, label: 'Avg Response Time', value: '1.2s', change: '-8%' },
            { icon: <TrendingUp className="h-6 w-6" />, label: 'Resolution Rate', value: '94%', change: '+3%' }
          ].map((stat, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="text-purple-600 dark:text-purple-400">
                  {stat.icon}
                </div>
                <span className="text-sm text-green-600 font-medium">{stat.change}</span>
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chat Sessions List */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Chat Sessions
                </h2>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {mockSessions.map((session) => (
                  <div
                    key={session.id}
                    onClick={() => setSelectedSession(session.id)}
                    className={`p-4 border-b border-gray-100 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                      selectedSession === session.id ? 'bg-purple-50 dark:bg-purple-900/20' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                          <Users className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white text-sm">
                            {session.visitorId}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {session.visitorInfo.location}
                          </p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(session.status)}`}>
                        {session.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2 truncate">
                      {session.lastUserMessage}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span>{session.messageCount} messages</span>
                      <span>{formatTimeAgo(session.lastMessage)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chat Detail View */}
          <div className="lg:col-span-2">
            {selectedSessionData ? (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm h-full flex flex-col">
                {/* Session Header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                      Chat Session: {selectedSessionData.visitorId}
                    </h2>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedSessionData.status)}`}>
                      {selectedSessionData.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Location</p>
                      <p className="font-medium text-gray-900 dark:text-white">{selectedSessionData.visitorInfo.location}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Device</p>
                      <p className="font-medium text-gray-900 dark:text-white">{selectedSessionData.visitorInfo.device}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Current Page</p>
                      <p className="font-medium text-gray-900 dark:text-white">{selectedSessionData.visitorInfo.page}</p>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {sessionMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] p-3 rounded-lg ${
                          message.sender === 'user'
                            ? 'bg-purple-600 text-white'
                            : message.sender === 'ai'
                            ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                            : 'bg-teal-100 dark:bg-teal-900 text-teal-900 dark:text-teal-100'
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs opacity-70">
                            {message.sender === 'ai' ? 'AI Bot' : message.sender === 'agent' ? 'Agent' : 'Visitor'}
                          </span>
                          <span className="text-xs opacity-70">
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Reply Input */}
                <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex space-x-3">
                    <input
                      type="text"
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      placeholder="Type your response..."
                      className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                    <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors flex items-center space-x-2">
                      <Reply className="h-4 w-4" />
                      <span>Send</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm h-full flex items-center justify-center">
                <div className="text-center">
                  <Eye className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    Select a Chat Session
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Choose a chat session from the list to view the conversation details
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatManagement;