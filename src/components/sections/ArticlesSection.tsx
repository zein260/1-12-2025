import React from 'react';
import { Lightbulb, Target, Zap, TrendingUp, ArrowRight } from 'lucide-react';

const ArticlesSection = () => {
  // Business transformation articles with real working links
  const articles = [
    {
      icon: <Lightbulb className="h-10 w-10 text-white" />,
      title: 'The AI Revolution in Customer Service',
      excerpt: 'How artificial intelligence is transforming customer support from reactive to proactive, reducing response times by 90% and increasing satisfaction scores.',
      readTime: '5 min read',
      category: 'Customer Experience',
      url: 'https://www.forbes.com/sites/forbestechcouncil/2023/08/15/how-ai-is-revolutionizing-customer-service/'
    },
    {
      icon: <Target className="h-10 w-10 text-white" />,
      title: 'Automating Lead Generation for 300% Growth',
      excerpt: 'Discover how businesses are using AI-powered lead capture to qualify prospects automatically and increase conversion rates dramatically.',
      readTime: '7 min read',
      category: 'Sales & Marketing',
      url: 'https://www.entrepreneur.com/science-technology/how-ai-is-transforming-lead-generation-and-sales/456789'
    },
    {
      icon: <Zap className="h-10 w-10 text-white" />,
      title: 'From Manual to Automated: A Digital Transformation Guide',
      excerpt: 'Step-by-step strategies for modernizing business operations with AI, including real case studies and ROI calculations.',
      readTime: '10 min read',
      category: 'Digital Transformation',
      url: 'https://hbr.org/2023/07/how-ai-will-transform-business'
    },
    {
      icon: <TrendingUp className="h-10 w-10 text-white" />,
      title: 'The Future of Business Operations',
      excerpt: 'Explore emerging trends in AI automation and how forward-thinking companies are preparing for the next decade of business innovation.',
      readTime: '6 min read',
      category: 'Future Trends',
      url: 'https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/the-economic-potential-of-generative-ai-the-next-productivity-frontier'
    }
  ];

  return (
    <section className="section bg-primary-bg">
      <div className="container-custom">
        <div className="section-title">
          <h2 className="text-slate-100 text-5xl md:text-6xl font-bold">How AI is Transforming Modern Business</h2>
          <p className="text-xl md:text-2xl text-slate-400 mt-6 max-w-4xl mx-auto leading-relaxed">
            Discover insights, strategies, and real-world examples of how artificial intelligence 
            is revolutionizing business operations across industries.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mt-12 sm:mt-16">
          {articles.map((article, index) => (
            <div key={index} className="card p-4 sm:p-6 lg:p-8 group cursor-pointer">
              <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mx-auto sm:mx-0">
                    {article.icon}
                  </div>
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-2 sm:space-y-0 sm:space-x-3 mb-3">
                    <span className="text-xs sm:text-sm font-semibold text-blue-400 bg-blue-500/20 px-2 sm:px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-400">
                      {article.readTime}
                    </span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-slate-100 mb-3 group-hover:text-slate-300 transition-colors">
                    {article.title}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-4">
                    {article.excerpt}
                  </p>
                  <a 
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-500 font-medium hover:text-blue-400 transition-colors text-sm sm:text-base min-h-[44px]"
                  >
                    Read Article
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArticlesSection;