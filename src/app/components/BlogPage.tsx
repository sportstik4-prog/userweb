import { Calendar, User, ArrowRight, Mail, CheckCircle, TrendingUp, Trophy, Dumbbell, Heart, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface BlogPageProps {
  onBack: () => void;
  onReadArticle: (articleId: string) => void;
}

const blogPosts = [
  {
    id: 1,
    title: '10 Essential Tips for Improving Your Cricket Batting Technique',
    excerpt: 'Master the art of batting with these proven techniques used by professional cricketers. Learn about stance, grip, and timing.',
    author: 'Rajesh Kumar',
    date: 'Feb 8, 2025',
    category: 'Cricket',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwYmF0dGluZ3xlbnwxfHx8fDE3Mzg2Mzg3MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    featured: true,
    icon: <Trophy className="size-5" />,
  },
  {
    id: 2,
    title: 'How to Choose the Perfect Badminton Racket for Your Playing Style',
    excerpt: 'A comprehensive guide to selecting the right badminton racket based on your skill level, playing style, and budget.',
    author: 'Priya Sharma',
    date: 'Feb 6, 2025',
    category: 'Badminton',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWRtaW50b24lMjByYWNrZXR8ZW58MXx8fHwxNzM4NjM4NzMyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    featured: false,
    icon: <Dumbbell className="size-5" />,
  },
  {
    id: 3,
    title: 'Top 5 Football Drills to Enhance Your Speed and Agility',
    excerpt: 'Boost your performance on the field with these high-intensity drills designed by professional football coaches.',
    author: 'Vikram Singh',
    date: 'Feb 5, 2025',
    category: 'Football',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHRyYWluaW5nfGVufDF8fHx8MTczODYzODczMnww&ixlib=rb-4.1.0&q=80&w=1080',
    featured: false,
    icon: <TrendingUp className="size-5" />,
  },
  {
    id: 4,
    title: 'Nutrition Guide for Athletes: What to Eat Before and After Training',
    excerpt: 'Learn about the best foods and supplements to fuel your workouts and optimize recovery for peak performance.',
    author: 'Dr. Anjali Mehta',
    date: 'Feb 4, 2025',
    category: 'Nutrition',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwZm9vZCUyMHNwb3J0c3xlbnwxfHx8fDE3Mzg2Mzg3MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    featured: false,
    icon: <Heart className="size-5" />,
  },
  {
    id: 5,
    title: 'Building a Winning Team: Communication Strategies for Team Sports',
    excerpt: 'Discover the key communication techniques that transform good teams into championship-winning squads.',
    author: 'Arjun Reddy',
    date: 'Feb 2, 2025',
    category: 'Team Sports',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwc3BvcnRzfGVufDF8fHx8MTczODYzODczMnww&ixlib=rb-4.1.0&q=80&w=1080',
    featured: false,
    icon: <Trophy className="size-5" />,
  },
  {
    id: 6,
    title: 'Mental Training: The Secret Weapon of Professional Athletes',
    excerpt: 'Explore mental conditioning techniques that help athletes perform under pressure and maintain focus during competition.',
    author: 'Sarah Johnson',
    date: 'Jan 30, 2025',
    category: 'Mental Training',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwYXRobGV0ZXxlbnwxfHx8fDE3Mzg2Mzg3MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    featured: false,
    icon: <Heart className="size-5" />,
  },
];

const categories = [
  { name: 'All', count: 24 },
  { name: 'Cricket', count: 8 },
  { name: 'Football', count: 6 },
  { name: 'Badminton', count: 5 },
  { name: 'Fitness', count: 3 },
  { name: 'Nutrition', count: 2 },
];

export function BlogPage({ onBack, onReadArticle }: BlogPageProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3000);
  };

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="size-6" />
          </button>
          <h1 className="text-xl">Blog & Newsletter</h1>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full translate-y-1/2 -translate-x-1/2"></div>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Mail className="size-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay Updated with Sportstik
            </h2>
            <p className="text-lg md:text-xl text-blue-100 mb-8">
              Get the latest sports tips, exclusive offers, and community updates delivered to your inbox weekly
            </p>
            
            {!subscribed ? (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-6 py-4 rounded-xl text-gray-900 outline-none focus:ring-4 focus:ring-white/30 text-lg"
                  required
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-gray-100 transition-colors font-bold text-lg whitespace-nowrap flex items-center justify-center gap-2"
                >
                  Subscribe Now
                  <ArrowRight className="size-5" />
                </button>
              </form>
            ) : (
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 max-w-xl mx-auto flex items-center justify-center gap-3">
                <CheckCircle className="size-6 text-white" />
                <span className="text-white text-lg font-medium">Thank you for subscribing!</span>
              </div>
            )}
            
            <p className="text-sm text-blue-100 mt-6">
              Join 50,000+ sports enthusiasts. No spam, unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>

      {/* Blogs Section */}
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Latest from Our Blog
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Expert tips, training guides, and inspiring stories from the sports community
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category.name
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category.name}
              <span className={`ml-2 text-sm ${
                selectedCategory === category.name ? 'text-blue-100' : 'text-gray-500'
              }`}>
                ({category.count})
              </span>
            </button>
          ))}
        </div>

        {/* Featured Blog Post */}
        {featuredPost && (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="h-[300px] md:h-[400px] lg:h-auto overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 md:p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-4 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold flex items-center gap-2">
                    <Trophy className="size-4" />
                    Featured
                  </span>
                  <span className="px-4 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold">
                    {featuredPost.category}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                  {featuredPost.title}
                </h3>
                <p className="text-gray-600 mb-6 text-base md:text-lg leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                  <div className="flex items-center gap-2">
                    <User className="size-4" />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="size-4" />
                    <span>{featuredPost.date}</span>
                  </div>
                  <div className="font-medium text-blue-600">
                    {featuredPost.readTime}
                  </div>
                </div>
                <button 
                  onClick={() => onReadArticle(String(featuredPost.id))}
                  className="self-start px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold flex items-center gap-2"
                >
                  Read Full Article
                  <ArrowRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Regular Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {regularPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => onReadArticle(String(post.id))}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold flex items-center gap-1">
                    {post.icon}
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-500">{post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 leading-snug line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <User className="size-3" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Calendar className="size-3" />
                    <span>{post.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center">
          <button className="px-8 py-4 bg-white border-2 border-blue-600 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-colors font-bold text-lg flex items-center gap-2 mx-auto">
            Load More Articles
            <ArrowRight className="size-5" />
          </button>
        </div>

        {/* Blog Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white text-center">
            <div className="text-3xl md:text-4xl font-bold mb-2">200+</div>
            <div className="text-sm md:text-base text-blue-100">Published Articles</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white text-center">
            <div className="text-3xl md:text-4xl font-bold mb-2">50K+</div>
            <div className="text-sm md:text-base text-purple-100">Monthly Readers</div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white text-center">
            <div className="text-3xl md:text-4xl font-bold mb-2">15+</div>
            <div className="text-sm md:text-base text-green-100">Expert Contributors</div>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white text-center">
            <div className="text-3xl md:text-4xl font-bold mb-2">10+</div>
            <div className="text-sm md:text-base text-orange-100">Sports Categories</div>
          </div>
        </div>
      </div>
    </div>
  );
}