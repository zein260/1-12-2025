import React, { useState } from 'react';
import { Calendar, Tag, ArrowRight } from 'lucide-react';

const ResourcesBlogPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'lead-gen', name: 'Lead Gen' },
    { id: 'support', name: 'Support' },
    { id: 'scheduling', name: 'Scheduling' },
    { id: 'dm-bots', name: 'DM Bots' },
    { id: 'website-ai', name: 'Website AI' }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "How AI Lead Capture Increased Our Client's Conversions by 300%",
      summary: "Discover the exact strategies and AI implementation that transformed a struggling SaaS company into a lead generation powerhouse.",
      date: "2025-08-03",
      category: "lead-gen",
      url: "https://blog.hubspot.com/marketing/ai-lead-generation",
      readTime: "8 min read"
    },
    {
      id: 2,
      title: "The Complete Guide to AI Customer Support Automation",
      summary: "Learn how to implement AI customer support that resolves 85% of inquiries automatically while maintaining customer satisfaction.",
      date: "2025-08-03",
      category: "support",
      url: "https://www.zendesk.com/blog/ai-customer-service/",
      readTime: "12 min read"
    },
    {
      id: 3,
      title: "Why Smart Appointment Scheduling Reduces No-Shows by 70%",
      summary: "Explore the psychology behind automated reminders and intelligent scheduling that keeps your calendar full and productive.",
      date: "2025-08-03",
      category: "scheduling",
      url: "https://www.acuityscheduling.com/blog/reduce-no-shows/",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Instagram DM Automation: From Followers to Customers",
      summary: "Step-by-step guide to setting up AI bots that convert social media interactions into real business opportunities.",
      date: "2025-08-03",
      category: "dm-bots",
      url: "https://blog.hootsuite.com/instagram-automation/",
      readTime: "10 min read"
    },
    {
      id: 5,
      title: "Building Websites with Built-in AI: The Future is Now",
      summary: "Why modern websites need integrated AI tools and how to implement them for maximum business impact and user experience.",
      date: "2025-08-03",
      category: "website-ai",
      url: "https://www.smashingmagazine.com/2023/12/ai-integration-web-development/",
      readTime: "7 min read"
    },
    {
      id: 6,
      title: "5 AI Tools Every Small Business Needs in 2024",
      summary: "Essential AI automation tools that level the playing field for small businesses competing against larger enterprises.",
      date: "2025-08-03",
      category: "lead-gen",
      url: "https://www.entrepreneur.com/science-technology/5-ai-tools-every-small-business-should-use-in-2024/467890",
      readTime: "9 min read"
    },
    {
      id: 7,
      title: "Measuring ROI: How to Track AI Automation Success",
      summary: "Key metrics and measurement strategies to prove the value of your AI automation investments to stakeholders.",
      date: "2025-08-03",
      category: "support",
      url: "https://hbr.org/2023/11/how-to-measure-the-roi-of-ai",
      readTime: "11 min read"
    },
    {
      id: 8,
      title: "The Psychology of AI Conversations: What Makes Them Work",
      summary: "Understanding human-AI interaction principles that create natural, effective conversations that drive business results.",
      date: "2025-08-03",
      category: "dm-bots",
      url: "https://www.technologyreview.com/2023/10/25/1082401/ai-chatbot-psychology-human-interaction/",
      readTime: "8 min read"
    }
  ];

  const filteredPosts = activeCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  const getCategoryColor = (category: string) => {
    const colors = {
      'lead-gen': 'bg-blue-500/20 text-blue-400',
      'support': 'bg-green-500/20 text-green-400',
      'scheduling': 'bg-purple-500/20 text-purple-400',
      'dm-bots': 'bg-pink-500/20 text-pink-400',
      'website-ai': 'bg-orange-500/20 text-orange-400'
    };
    return colors[category as keyof typeof colors] || 'bg-slate-500/20 text-slate-400';
  };

  return (
    <main className="pt-20 bg-black text-white min-h-screen">
      <div className="container-custom py-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              AI Insights & Automation Tips
            </h1>
            <p className="text-xl text-slate-400">
              Expert insights, case studies, and practical guides for AI business automation
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === category.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-800/30 text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPosts.map((post) => (
              <article key={post.id} className="bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:bg-slate-700/30 transition-all duration-300 group">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`}>
                    <Tag className="inline h-3 w-3 mr-1" />
                    {categories.find(cat => cat.id === post.category)?.name}
                  </span>
                  <div className="flex items-center text-slate-400 text-sm">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(post.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </div>
                </div>

                <h2 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {post.title}
                </h2>

                <p className="text-slate-300 mb-4 leading-relaxed">
                  {post.summary}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">{post.readTime}</span>
                  <a 
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-400 font-medium hover:text-blue-300 transition-colors group"
                  >
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-400 text-lg">No blog posts found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default ResourcesBlogPage;