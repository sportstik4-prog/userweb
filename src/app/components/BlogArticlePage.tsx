import { ArrowLeft, Calendar, User, Clock, Share2, Bookmark, ThumbsUp, MessageCircle, Facebook, Twitter, Linkedin, Link as LinkIcon, Tag } from 'lucide-react';
import { useState } from 'react';

interface BlogArticlePageProps {
  articleId: string;
  onBack: () => void;
}

// Mock article data - in a real app, this would be fetched based on articleId
const article = {
  id: 1,
  title: '10 Essential Tips for Improving Your Cricket Batting Technique',
  category: 'Cricket',
  author: {
    name: 'Rajesh Kumar',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3Mzg2Mzg3MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    bio: 'Professional cricket coach with 15+ years of experience. Former state-level player.',
    role: 'Cricket Coach',
  },
  date: 'Feb 8, 2025',
  readTime: '5 min read',
  image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwYmF0dGluZ3xlbnwxfHx8fDE3Mzg2Mzg3MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  tags: ['Cricket', 'Batting', 'Training', 'Technique', 'Sports Tips'],
  likes: 234,
  comments: 42,
  content: [
    {
      type: 'paragraph',
      text: 'Cricket is a game of technique, patience, and precision. Whether you\'re a beginner or an experienced player looking to refine your skills, mastering the fundamentals of batting is crucial for success at any level.',
    },
    {
      type: 'heading',
      text: '1. Perfect Your Stance',
    },
    {
      type: 'paragraph',
      text: 'Your batting stance is the foundation of your entire batting technique. Stand side-on to the bowler with your feet shoulder-width apart. Your weight should be evenly distributed, and your knees slightly bent. Keep your head level and eyes focused on the bowler.',
    },
    {
      type: 'paragraph',
      text: 'A good stance allows you to move quickly in any direction and maintain balance throughout your shot. Practice your stance in front of a mirror to ensure proper alignment.',
    },
    {
      type: 'heading',
      text: '2. Master the Grip',
    },
    {
      type: 'paragraph',
      text: 'The way you hold your bat significantly affects your stroke play. The V\'s formed by your thumb and index finger on both hands should point between your shoulder and the middle of the bat handle. Your bottom hand provides power, while your top hand guides direction.',
    },
    {
      type: 'paragraph',
      text: 'Experiment with your grip during practice sessions to find what feels most comfortable while maintaining control. A relaxed grip is key - tension in your hands can restrict your shot-making ability.',
    },
    {
      type: 'heading',
      text: '3. Watch the Ball',
    },
    {
      type: 'paragraph',
      text: 'This might sound obvious, but watching the ball from the bowler\'s hand right onto your bat is one of the most important skills in cricket. Train your eyes to pick up the ball early and track it throughout its flight.',
    },
    {
      type: 'paragraph',
      text: 'Practice drills where someone throws balls at varying speeds and angles to improve your ball-tracking ability. This skill becomes automatic with consistent practice.',
    },
    {
      type: 'heading',
      text: '4. Footwork is Everything',
    },
    {
      type: 'paragraph',
      text: 'Good footwork allows you to get into the right position to play your shots. Move your feet quickly and decisively - either forward to meet the ball early or back to give yourself time to react. Practice moving your feet independently of your hands.',
    },
    {
      type: 'paragraph',
      text: 'Set up cones or markers during practice to work on precise foot placement. Good footwork is what separates average batsmen from great ones.',
    },
    {
      type: 'heading',
      text: '5. Play Straight',
    },
    {
      type: 'paragraph',
      text: 'Playing with a straight bat is fundamental to good batting technique. When the ball is in your hitting zone, ensure your bat comes down straight rather than at an angle. This increases your margin for error and reduces the chance of edges.',
    },
    {
      type: 'heading',
      text: '6. Timing Over Power',
    },
    {
      type: 'paragraph',
      text: 'Many young players make the mistake of trying to hit every ball as hard as possible. Focus on timing instead. A well-timed shot with a full follow-through will often travel further than a muscled shot with poor technique.',
    },
    {
      type: 'paragraph',
      text: 'Practice your shots in slow motion first, focusing on the complete arc of your swing and proper weight transfer.',
    },
    {
      type: 'heading',
      text: '7. Head Position and Balance',
    },
    {
      type: 'paragraph',
      text: 'Keep your head still and level throughout your shot. Your head is the reference point for your body, so any unnecessary movement can throw off your balance and timing. Your head should be over the ball at the point of contact.',
    },
    {
      type: 'heading',
      text: '8. Practice Different Shot Types',
    },
    {
      type: 'paragraph',
      text: 'Don\'t just practice your favorite shots. Work on all types - defensive shots, drives, cuts, pulls, and sweeps. Understanding when to play each shot based on the ball\'s line and length is crucial for becoming a complete batsman.',
    },
    {
      type: 'heading',
      text: '9. Mental Preparation',
    },
    {
      type: 'paragraph',
      text: 'Batting is as much mental as it is physical. Develop a pre-ball routine to help you focus. Visualize playing successful shots before you face the bowler. Stay calm and composed, especially after getting beaten or playing a poor shot.',
    },
    {
      type: 'heading',
      text: '10. Regular Practice and Patience',
    },
    {
      type: 'paragraph',
      text: 'There\'s no substitute for regular, focused practice. Spend time in the nets working on specific aspects of your technique. Film yourself batting to identify areas for improvement. Be patient - mastering batting technique takes time and dedication.',
    },
    {
      type: 'paragraph',
      text: 'Remember, even professional cricketers continually work on their technique. Make practice a habit, stay committed to improvement, and you\'ll see results in your batting performance.',
    },
    {
      type: 'conclusion',
      text: 'By focusing on these ten essential tips and committing to regular practice, you\'ll develop a solid batting technique that will serve you well throughout your cricket career. Keep learning, stay disciplined, and enjoy the journey of becoming a better batsman.',
    },
  ],
};

const relatedArticles = [
  {
    id: 2,
    title: 'How to Choose the Perfect Badminton Racket',
    category: 'Badminton',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWRtaW50b24lMjByYWNrZXR8ZW58MXx8fHwxNzM4NjM4NzMyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    readTime: '4 min read',
  },
  {
    id: 3,
    title: 'Top 5 Football Drills for Speed and Agility',
    category: 'Football',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHRyYWluaW5nfGVufDF8fHx8MTczODYzODczMnww&ixlib=rb-4.1.0&q=80&w=1080',
    readTime: '6 min read',
  },
  {
    id: 4,
    title: 'Nutrition Guide for Athletes',
    category: 'Nutrition',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwZm9vZCUyMHNwb3J0c3xlbnwxfHx8fDE3Mzg2Mzg3MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    readTime: '7 min read',
  },
];

export function BlogArticlePage({ articleId, onBack }: BlogArticlePageProps) {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const handleShare = (platform: string) => {
    console.log(`Sharing to ${platform}`);
    setShowShareMenu(false);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard!');
    setShowShareMenu(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="size-6" />
            <span className="hidden md:inline">Back to Blog</span>
          </button>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setBookmarked(!bookmarked)}
              className={`p-2 rounded-full transition-colors ${
                bookmarked ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'
              }`}
            >
              <Bookmark className={`size-5 ${bookmarked ? 'fill-current' : ''}`} />
            </button>
            <div className="relative">
              <button
                onClick={() => setShowShareMenu(!showShareMenu)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Share2 className="size-5" />
              </button>
              
              {showShareMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-10">
                  <button
                    onClick={() => handleShare('facebook')}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3"
                  >
                    <Facebook className="size-4 text-blue-600" />
                    <span className="text-sm">Facebook</span>
                  </button>
                  <button
                    onClick={() => handleShare('twitter')}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3"
                  >
                    <Twitter className="size-4 text-sky-500" />
                    <span className="text-sm">Twitter</span>
                  </button>
                  <button
                    onClick={() => handleShare('linkedin')}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3"
                  >
                    <Linkedin className="size-4 text-blue-700" />
                    <span className="text-sm">LinkedIn</span>
                  </button>
                  <div className="border-t border-gray-200 my-1"></div>
                  <button
                    onClick={handleCopyLink}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3"
                  >
                    <LinkIcon className="size-4 text-gray-600" />
                    <span className="text-sm">Copy Link</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        {/* Category Badge */}
        <div className="mb-4">
          <span className="px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
            {article.category}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          {article.title}
        </h1>

        {/* Meta Information */}
        <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-gray-600 mb-8 pb-8 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <div className="font-medium text-gray-900">{article.author.name}</div>
              <div className="text-xs text-gray-500">{article.author.role}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="size-4" />
            <span>{article.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="size-4" />
            <span>{article.readTime}</span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="mb-8 rounded-2xl overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-[300px] md:h-[500px] object-cover"
          />
        </div>

        {/* Article Body */}
        <div className="prose prose-lg max-w-none">
          {article.content.map((block, index) => {
            if (block.type === 'heading') {
              return (
                <h2 key={index} className="text-2xl md:text-3xl font-bold text-gray-900 mt-8 mb-4">
                  {block.text}
                </h2>
              );
            }
            if (block.type === 'paragraph') {
              return (
                <p key={index} className="text-gray-700 text-lg leading-relaxed mb-6">
                  {block.text}
                </p>
              );
            }
            if (block.type === 'conclusion') {
              return (
                <div key={index} className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-xl my-8">
                  <p className="text-gray-800 text-lg leading-relaxed font-medium">
                    {block.text}
                  </p>
                </div>
              );
            }
            return null;
          })}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-gray-200">
          {article.tags.map((tag) => (
            <button
              key={tag}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors flex items-center gap-2"
            >
              <Tag className="size-3" />
              {tag}
            </button>
          ))}
        </div>

        {/* Engagement Actions */}
        <div className="flex items-center gap-6 mt-8 pt-8 border-t border-gray-200">
          <button
            onClick={() => setLiked(!liked)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${
              liked ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <ThumbsUp className={`size-5 ${liked ? 'fill-current' : ''}`} />
            <span className="font-medium">{article.likes + (liked ? 1 : 0)}</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors">
            <MessageCircle className="size-5" />
            <span className="font-medium">{article.comments}</span>
          </button>
        </div>

        {/* Author Bio */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 md:p-8 mt-12">
          <div className="flex flex-col md:flex-row gap-6">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-24 h-24 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="text-sm text-blue-600 font-semibold mb-1">About the Author</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{article.author.name}</h3>
              <p className="text-gray-700 mb-4">{article.author.bio}</p>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                View Profile
              </button>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((relatedArticle) => (
              <div
                key={relatedArticle.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={relatedArticle.image}
                    alt={relatedArticle.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">
                    {relatedArticle.category}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2 line-clamp-2">
                    {relatedArticle.title}
                  </h3>
                  <div className="text-sm text-gray-600">{relatedArticle.readTime}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}