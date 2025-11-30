import React, { useState } from 'react';
import { Search, BookOpen } from 'lucide-react';

const ResourcesGlossaryPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Terms' },
    { id: 'ai-basics', name: 'AI Basics' },
    { id: 'automation', name: 'Automation' },
    { id: 'chatbots', name: 'Chatbots' },
    { id: 'integrations', name: 'Integrations' },
    { id: 'analytics', name: 'Analytics' }
  ];

  const glossaryTerms = [
    {
      term: 'Artificial Intelligence (AI)',
      category: 'ai-basics',
      definition: 'Computer systems that can perform tasks that typically require human intelligence, such as understanding language, recognizing patterns, and making decisions.'
    },
    {
      term: 'Machine Learning',
      category: 'ai-basics',
      definition: 'A subset of AI that enables systems to automatically learn and improve from experience without being explicitly programmed for every scenario.'
    },
    {
      term: 'Natural Language Processing (NLP)',
      category: 'ai-basics',
      definition: 'The branch of AI that helps computers understand, interpret, and generate human language in a valuable way.'
    },
    {
      term: 'Chatbot',
      category: 'chatbots',
      definition: 'An AI-powered software application that conducts conversations with users through text or voice interactions, simulating human conversation.'
    },
    {
      term: 'Conversational AI',
      category: 'chatbots',
      definition: 'Advanced AI technology that enables machines to understand, process, and respond to human language in a natural, conversational manner.'
    },
    {
      term: 'Intent Recognition',
      category: 'chatbots',
      definition: 'The ability of AI systems to understand what a user wants to accomplish based on their input, even when expressed in different ways.'
    },
    {
      term: 'Workflow Automation',
      category: 'automation',
      definition: 'The use of technology to automate complex business processes and workflows, reducing manual effort and improving efficiency.'
    },
    {
      term: 'Lead Qualification',
      category: 'automation',
      definition: 'The process of determining whether a potential customer has the interest, authority, and budget to make a purchase.'
    },
    {
      term: 'CRM Integration',
      category: 'integrations',
      definition: 'The process of connecting AI tools with Customer Relationship Management systems to automatically sync data and streamline operations.'
    },
    {
      term: 'API (Application Programming Interface)',
      category: 'integrations',
      definition: 'A set of protocols and tools that allows different software applications to communicate and share data with each other.'
    },
    {
      term: 'Webhook',
      category: 'integrations',
      definition: 'A method for applications to provide real-time information to other applications by automatically sending data when specific events occur.'
    },
    {
      term: 'Conversion Rate',
      category: 'analytics',
      definition: 'The percentage of visitors or leads who complete a desired action, such as making a purchase or booking an appointment.'
    },
    {
      term: 'Lead Scoring',
      category: 'analytics',
      definition: 'A methodology used to rank prospects based on their likelihood to become customers, using various criteria and behaviors.'
    },
    {
      term: 'Sentiment Analysis',
      category: 'analytics',
      definition: 'The use of AI to determine the emotional tone behind text, helping understand customer feelings and attitudes.'
    },
    {
      term: 'Escalation',
      category: 'automation',
      definition: 'The process of transferring a conversation or task from an AI system to a human agent when the AI cannot adequately handle the situation.'
    },
    {
      term: 'Training Data',
      category: 'ai-basics',
      definition: 'The dataset used to teach AI systems how to make predictions or decisions by providing examples of inputs and desired outputs.'
    },
    {
      term: 'Fallback Response',
      category: 'chatbots',
      definition: 'A default response that a chatbot provides when it cannot understand or appropriately respond to a user\'s input.'
    },
    {
      term: 'Multi-channel',
      category: 'automation',
      definition: 'The ability to operate across multiple communication channels (website, social media, email, etc.) simultaneously.'
    },
    {
      term: 'Real-time Processing',
      category: 'automation',
      definition: 'The ability to process and respond to data or requests immediately as they occur, without noticeable delay.'
    },
    {
      term: 'Personalization',
      category: 'ai-basics',
      definition: 'The practice of tailoring experiences, content, or responses to individual users based on their preferences, behavior, or characteristics.'
    }
  ];

  const filteredTerms = glossaryTerms.filter(term => {
    const matchesCategory = activeCategory === 'all' || term.category === activeCategory;
    const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         term.definition.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort terms alphabetically
  const sortedTerms = filteredTerms.sort((a, b) => a.term.localeCompare(b.term));

  return (
    <main className="pt-20 bg-black text-white min-h-screen">
      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-blue-400" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              AI Glossary
            </h1>
            <p className="text-xl text-slate-400">
              Essential AI and automation terms explained in simple language
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search terms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-800/30 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === category.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-800/30 text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Terms List */}
          <div className="space-y-6">
            {sortedTerms.map((item, index) => (
              <div key={index} className="bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white">{item.term}</h3>
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-medium">
                    {categories.find(cat => cat.id === item.category)?.name.replace(' Terms', '')}
                  </span>
                </div>
                <p className="text-slate-300 leading-relaxed">{item.definition}</p>
              </div>
            ))}
          </div>

          {sortedTerms.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-400 text-lg">No terms found matching your search.</p>
            </div>
          )}

          {/* Additional Resources */}
          <div className="mt-16 bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50 p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Need More Information?</h2>
            <p className="text-slate-300 mb-6">
              Can't find the term you're looking for? Our team is here to help explain any AI or automation concept.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                Contact Support
              </button>
              <button className="px-6 py-3 bg-slate-700/50 text-slate-300 rounded-lg hover:bg-slate-600/50 transition-colors">
                Request New Term
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ResourcesGlossaryPage;