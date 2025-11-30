import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Bot, User, Send, Instagram, MessageCircle, Heart, ShoppingCart, Star, Zap, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  platform?: 'instagram' | 'facebook' | 'whatsapp';
}

const SocialMediaBotDemoPage = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<'instagram' | 'facebook' | 'whatsapp'>('instagram');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: "Hi! 👋 Thanks for reaching out on Instagram! I'm AllyFlow AI and I can help you with product questions, orders, bookings, and more. What can I help you with today?",
      timestamp: new Date(),
      platform: 'instagram'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [conversationStats, setConversationStats] = useState({
    messagesHandled: 0,
    ordersProcessed: 0,
    appointmentsBooked: 0,
    customerSatisfaction: 95
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = (userMessage: string, platform: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Update stats
    setConversationStats(prev => ({
      ...prev,
      messagesHandled: prev.messagesHandled + 1
    }));
    
    if (lowerMessage.includes('product') || lowerMessage.includes('item') || lowerMessage.includes('buy') || lowerMessage.includes('shop')) {
      return `Great question about our products! 🛍️

Here are our popular items:
• Premium Fitness Gear - $49.99
• Workout Supplements - $29.99  
• Training Programs - $19.99
• Yoga Equipment - $39.99

Would you like me to:
1️⃣ Send you our full catalog
2️⃣ Help you place an order
3️⃣ Answer specific product questions
4️⃣ Check current promotions

Just reply with the number or ask me anything! 💪`;
    }
    
    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('how much')) {
      return `Here are our current prices: 💰

🏋️ **Fitness Equipment:**
• Resistance Bands Set - $24.99
• Yoga Mat Premium - $39.99
• Dumbbells (pair) - $59.99
• Kettlebell Set - $89.99

💊 **Supplements:**
• Protein Powder - $29.99
• Pre-Workout - $24.99
• Recovery Drink - $19.99
• Vitamin Pack - $34.99

📚 **Programs:**
• 30-Day Challenge - $19.99
• Personal Training - $49.99
• Nutrition Guide - $14.99

🎉 **Special Offer:** Use code SOCIAL20 for 20% off your first order!

Want to order? I can help you complete your purchase right here! 🛒`;
    }
    
    if (lowerMessage.includes('order') || lowerMessage.includes('purchase') || lowerMessage.includes('checkout') || lowerMessage.includes('buy now')) {
      setConversationStats(prev => ({
        ...prev,
        ordersProcessed: prev.ordersProcessed + 1
      }));
      
      return `Perfect! Let me help you place an order 🛒

To complete your purchase, I'll need:
1️⃣ Which product(s) you want
2️⃣ Your shipping address  
3️⃣ Payment method preference

I can process your order securely through ${platform === 'instagram' ? 'Instagram' : platform === 'facebook' ? 'Facebook' : 'WhatsApp'} and send you a secure payment link.

**Current Promotions:**
🎯 Free shipping on orders over $50
🎯 20% off with code SOCIAL20
🎯 Buy 2 get 1 free on supplements

What would you like to order? 📦`;
    }
    
    if (lowerMessage.includes('appointment') || lowerMessage.includes('book') || lowerMessage.includes('schedule') || lowerMessage.includes('class')) {
      setConversationStats(prev => ({
        ...prev,
        appointmentsBooked: prev.appointmentsBooked + 1
      }));
      
      return `I'd love to help you book an appointment! 📅

**Available Services:**
🏋️ Personal Training Session - 60 min ($75)
🧘 Yoga Class - 45 min ($25)  
💪 Fitness Consultation - 30 min ($50)
🥗 Nutrition Coaching - 45 min ($60)

**This Week's Availability:**
• Monday: 9 AM, 2 PM, 5 PM
• Tuesday: 10 AM, 3 PM, 6 PM
• Wednesday: 9 AM, 1 PM, 4 PM
• Thursday: 11 AM, 4 PM, 7 PM
• Friday: 9 AM, 2 PM, 5 PM

Which service interests you and what time works best? I can book it instantly and send you a calendar invite! ⚡`;
    }
    
    if (lowerMessage.includes('shipping') || lowerMessage.includes('delivery')) {
      return `Here's our shipping info 📦

🚚 **Shipping Options:**
• Standard (3-5 days) - FREE over $50
• Express (1-2 days) - $9.99
• Same Day (select cities) - $19.99
• International - Starting at $15.99

🌍 **We ship to:**
• All 50 US states
• Canada & Mexico  
• 25+ international countries

📱 **Tracking:**
You'll get real-time updates via ${platform === 'instagram' ? 'Instagram DM' : platform === 'facebook' ? 'Facebook Messenger' : 'WhatsApp'}!

🎁 **Free shipping automatically applied on orders $50+**

Ready to place an order? 🛍️`;
    }
    
    if (lowerMessage.includes('return') || lowerMessage.includes('refund') || lowerMessage.includes('exchange')) {
      return `No worries! Our return policy is super flexible 🔄

✅ **30-day return window**
✅ **Free return shipping**  
✅ **Full refund or exchange**
✅ **No questions asked**

**To start a return:**
1️⃣ Send me your order number
2️⃣ Tell me what you'd like to return
3️⃣ I'll send you a prepaid return label

**Exchange Process:**
• Same item, different size/color: FREE
• Different item: Pay/receive difference
• Instant processing once we receive item

We want you to be 100% happy with your purchase! 😊

Need help with a specific order?`;
    }
    
    if (lowerMessage.includes('discount') || lowerMessage.includes('coupon') || lowerMessage.includes('promo') || lowerMessage.includes('deal')) {
      return `Great timing! Here are our current deals 🎉

🔥 **Active Promotions:**
• SOCIAL20 - 20% off everything
• FREESHIP - Free shipping (no minimum)
• BUNDLE30 - 30% off when you buy 3+ items
• FIRST15 - 15% off for new customers

💎 **VIP Member Benefits:**
• Exclusive 25% discount
• Early access to sales
• Free express shipping
• Birthday month 50% off

🎯 **Flash Sale:** Next 2 hours only - Buy one get one 50% off on all supplements!

Which offer interests you most? I can apply it to your order right now! 💰`;
    }
    
    if (lowerMessage.includes('hours') || lowerMessage.includes('open') || lowerMessage.includes('time')) {
      return `Here are our hours and contact info ⏰

🏪 **Store Hours:**
• Monday - Friday: 6 AM - 10 PM
• Saturday: 7 AM - 9 PM  
• Sunday: 8 AM - 8 PM

💬 **Customer Support:**
• ${platform === 'instagram' ? 'Instagram DM' : platform === 'facebook' ? 'Facebook Messenger' : 'WhatsApp'}: 24/7 (AI + Human)
• Phone: Mon-Fri 9 AM - 6 PM
• Email: Always within 2 hours

📍 **Location:**
123 Fitness Street, Wellness City
(Click for directions)

🤖 **AI Assistant:** That's me! Available 24/7 for instant help with orders, questions, and bookings.

What can I help you with right now?`;
    }
    
    if (lowerMessage.includes('review') || lowerMessage.includes('testimonial') || lowerMessage.includes('feedback')) {
      return `We love hearing from our customers! ⭐

🌟 **Recent Reviews:**
"Amazing products and instant customer service through ${platform}! Ordered at midnight and got immediate help." - Sarah M. ⭐⭐⭐⭐⭐

"The AI assistant helped me find the perfect workout plan. So convenient!" - Mike T. ⭐⭐⭐⭐⭐

"Fast shipping, great quality, and love the 24/7 support!" - Jessica L. ⭐⭐⭐⭐⭐

📊 **Our Stats:**
• 4.9/5 average rating
• 98% customer satisfaction
• 50,000+ happy customers
• 24/7 instant support

Want to leave a review? I can send you a quick link, or you can share your experience right here! 

How has your experience been with us? 💭`;
    }
    
    return `Thanks for your message! 😊

I can help you with:
🛍️ **Shopping** - Browse products & place orders
📅 **Bookings** - Schedule appointments & classes  
📦 **Orders** - Track shipments & returns
💬 **Support** - Answer any questions
🎁 **Deals** - Current promotions & discounts

**Popular right now:**
• "Show me your best sellers"
• "Book a training session"  
• "What deals do you have?"
• "Track my order"

What would you like to know more about? Just ask me anything! 

🔥 **Flash Sale Alert:** 20% off everything with code SOCIAL20!`;
  };

  const handleSendMessage = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: input,
      timestamp: new Date(),
      platform: selectedPlatform
    };

    setMessages(prev => [...prev, userMessage]);
    const userInput = input;
    setInput('');
    setIsTyping(true);

    // Simulate AI processing time
    setTimeout(() => {
      setIsTyping(false);
      const aiResponse = generateAIResponse(userInput, selectedPlatform);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponse,
        timestamp: new Date(),
        platform: selectedPlatform
      };

      setMessages(prev => [...prev, aiMessage]);
    }, 1000 + Math.random() * 1000);
  };

  const quickActions = [
    '🛍️ Show me products',
    '💰 What are your prices?',
    '📅 Book appointment',
    '📦 Shipping info',
    '🔄 Return policy',
    '🎁 Current deals'
  ];

  const handleQuickAction = (action: string) => {
    setInput(action);
    setTimeout(() => handleSendMessage(), 100);
  };

  const switchPlatform = (platform: 'instagram' | 'facebook' | 'whatsapp') => {
    setSelectedPlatform(platform);
    setMessages([
      {
        id: '1',
        sender: 'ai',
        text: `Hi! 👋 Thanks for reaching out on ${platform === 'instagram' ? 'Instagram' : platform === 'facebook' ? 'Facebook' : 'WhatsApp'}! I'm AllyFlow AI and I can help you with product questions, orders, bookings, and more. What can I help you with today?`,
        timestamp: new Date(),
        platform
      }
    ]);
    setInput('');
    setConversationStats({
      messagesHandled: 0,
      ordersProcessed: 0,
      appointmentsBooked: 0,
      customerSatisfaction: 95
    });
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'instagram': return <Instagram className="h-5 w-5" />;
      case 'facebook': return <MessageCircle className="h-5 w-5" />;
      case 'whatsapp': return <MessageCircle className="h-5 w-5" />;
      default: return <MessageCircle className="h-5 w-5" />;
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'instagram': return 'from-pink-500 to-purple-500';
      case 'facebook': return 'from-blue-500 to-blue-600';
      case 'whatsapp': return 'from-green-500 to-green-600';
      default: return 'from-gray-500 to-gray-600';
    }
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
            Social Media AI DM Bot Demo
          </h1>
          <p className="text-xl text-slate-400">
            Experience how AllyFlow automates Instagram, Facebook, and WhatsApp messaging
          </p>
        </div>

        {/* Demo Container */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Platform Selector */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 mb-6">
              <h3 className="text-lg font-bold text-white mb-4">Select Platform</h3>
              <div className="space-y-3">
                {[
                  { id: 'instagram', name: 'Instagram', icon: <Instagram className="h-5 w-5" /> },
                  { id: 'facebook', name: 'Facebook', icon: <MessageCircle className="h-5 w-5" /> },
                  { id: 'whatsapp', name: 'WhatsApp', icon: <MessageCircle className="h-5 w-5" /> }
                ].map((platform) => (
                  <button
                    key={platform.id}
                    onClick={() => switchPlatform(platform.id as any)}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all ${
                      selectedPlatform === platform.id
                        ? 'bg-white text-black'
                        : 'bg-gray-800/50 text-white hover:bg-gray-700/50'
                    }`}
                  >
                    {platform.icon}
                    <span className="font-medium">{platform.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
              <h3 className="text-lg font-bold text-white mb-4">Performance</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-300">Messages</span>
                  <span className="text-white font-medium">{conversationStats.messagesHandled}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Orders</span>
                  <span className="text-white font-medium">{conversationStats.ordersProcessed}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Bookings</span>
                  <span className="text-white font-medium">{conversationStats.appointmentsBooked}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Satisfaction</span>
                  <span className="text-white font-medium">{conversationStats.customerSatisfaction}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Interface */}
          <div className="lg:col-span-3">
            <div className="bg-black rounded-xl shadow-2xl border border-white/20 overflow-hidden">
              <div className={`bg-gradient-to-r ${getPlatformColor(selectedPlatform)} text-white p-4`}>
                <div className="flex items-center space-x-3">
                  {getPlatformIcon(selectedPlatform)}
                  <div>
                    <h3 className="font-semibold">
                      {selectedPlatform === 'instagram' ? 'Instagram' : 
                       selectedPlatform === 'facebook' ? 'Facebook' : 'WhatsApp'} DM Bot
                    </h3>
                    <p className="text-sm opacity-90">AllyFlow AI Assistant</p>
                  </div>
                  <div className="ml-auto flex items-center space-x-2">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <span className="text-sm">Online</span>
                  </div>
                </div>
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
                  
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-gray-800 text-white border border-gray-600 p-3 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <Bot size={16} className="text-white" />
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
                    placeholder={`Message on ${selectedPlatform}...`}
                    className="flex-1 p-3 border border-gray-600 rounded-lg bg-gray-800 text-white placeholder-gray-400"
                    disabled={isTyping}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={isTyping || !input.trim()}
                    className="px-4 py-3 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-1 disabled:opacity-50"
                  >
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center mb-4">
              <Globe className="h-8 w-8 text-white mr-3" />
              <h3 className="text-xl font-bold text-white">Multi-Platform</h3>
            </div>
            <ul className="space-y-2 text-slate-300">
              <li>• Instagram Direct Messages</li>
              <li>• Facebook Messenger</li>
              <li>• WhatsApp Business API</li>
              <li>• Unified conversation management</li>
            </ul>
          </div>
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center mb-4">
              <Zap className="h-8 w-8 text-white mr-3" />
              <h3 className="text-xl font-bold text-white">Smart Automation</h3>
            </div>
            <ul className="space-y-2 text-slate-300">
              <li>• Product recommendations</li>
              <li>• Order processing</li>
              <li>• Appointment booking</li>
              <li>• Lead qualification</li>
            </ul>
          </div>
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center mb-4">
              <Star className="h-8 w-8 text-white mr-3" />
              <h3 className="text-xl font-bold text-white">Business Impact</h3>
            </div>
            <ul className="space-y-2 text-slate-300">
              <li>• 45% higher conversion rates</li>
              <li>• 24/7 customer engagement</li>
              <li>• Reduced response time</li>
              <li>• Increased sales through social</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SocialMediaBotDemoPage;