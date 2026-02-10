import { ArrowLeft, Building2, Users, TrendingUp, DollarSign, Calendar, Award, ChevronRight, CheckCircle } from 'lucide-react';

interface PartnerPageProps {
  onBack: () => void;
}

const partnerBenefits = [
  {
    icon: <TrendingUp className="size-6" />,
    title: 'Grow Your Business',
    description: 'Reach thousands of sports enthusiasts looking for venues and services',
  },
  {
    icon: <DollarSign className="size-6" />,
    title: 'Increase Revenue',
    description: 'Fill empty slots and maximize your facility utilization',
  },
  {
    icon: <Users className="size-6" />,
    title: 'Build Community',
    description: 'Connect with local sports communities and regular customers',
  },
  {
    icon: <Calendar className="size-6" />,
    title: 'Easy Management',
    description: 'Manage bookings, schedules, and payments all in one place',
  },
];

const partnerTypes = [
  {
    id: 'venue',
    icon: <Building2 className="size-8" />,
    title: 'Venue Owner',
    description: 'List your sports facility and get bookings',
    features: ['Online booking system', 'Payment processing', 'Calendar management', 'Customer reviews'],
    color: 'bg-blue-50 text-blue-600',
    borderColor: 'border-blue-200',
  },
  {
    id: 'trainer',
    icon: <Award className="size-8" />,
    title: 'Sports Trainer',
    description: 'Offer training sessions and coaching',
    features: ['Profile showcase', 'Session scheduling', 'Client management', 'Secure payments'],
    color: 'bg-purple-50 text-purple-600',
    borderColor: 'border-purple-200',
  },
  {
    id: 'organizer',
    icon: <Users className="size-8" />,
    title: 'Event Organizer',
    description: 'Host tournaments and sports events',
    features: ['Event promotion', 'Team registration', 'Bracket management', 'Ticketing system'],
    color: 'bg-green-50 text-green-600',
    borderColor: 'border-green-200',
  },
];

const successStories = [
  {
    name: 'Elite Sports Arena',
    type: 'Venue Partner',
    image: 'https://images.unsplash.com/photo-1759733858225-f6d984629ea9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjB2ZW51ZSUyMGNyaWNrZXQlMjBmaWVsZHxlbnwxfHx8fDE3NzAxODI0NzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    achievement: '200+ bookings/month',
    testimonial: 'Sportstik helped us increase our bookings by 150% in just 3 months!',
  },
  {
    name: 'Coach Rajesh Kumar',
    type: 'Trainer Partner',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjB0cmFpbmVyJTIwY29hY2h8ZW58MXx8fHwxNzM4NjM4NzMyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    achievement: '50+ students trained',
    testimonial: 'The platform made it easy to connect with serious athletes looking for quality coaching.',
  },
  {
    name: 'Bangalore Cricket League',
    type: 'Event Organizer',
    image: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwdG91cm5hbWVudCUyMHRlYW18ZW58MXx8fHwxNzM4NjM4NzMyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    achievement: '500+ participants',
    testimonial: 'Managing tournaments has never been easier. Great platform for sports organizers!',
  },
];

export function PartnerPage({ onBack }: PartnerPageProps) {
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
          <h1 className="text-xl">Partner with Sportstik</h1>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join India's Fastest Growing Sports Platform
          </h2>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Partner with us to reach thousands of sports enthusiasts and grow your business
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg">
              <div className="text-2xl font-bold">10,000+</div>
              <div className="text-sm text-blue-100">Active Users</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg">
              <div className="text-2xl font-bold">500+</div>
              <div className="text-sm text-blue-100">Partner Venues</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg">
              <div className="text-2xl font-bold">50+</div>
              <div className="text-sm text-blue-100">Cities</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {/* Benefits Section */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-center">Why Partner With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partnerBenefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                  {benefit.icon}
                </div>
                <h3 className="font-bold mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Partner Types */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-center">Choose Your Partnership Type</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {partnerTypes.map((type) => (
              <div
                key={type.id}
                className={`bg-white rounded-xl border-2 ${type.borderColor} p-6 hover:shadow-lg transition-all cursor-pointer group`}
              >
                <div className={`w-16 h-16 ${type.color} rounded-xl flex items-center justify-center mb-4`}>
                  {type.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{type.title}</h3>
                <p className="text-gray-600 mb-4">{type.description}</p>
                <ul className="space-y-2 mb-6">
                  {type.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="size-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 group-hover:gap-3 transition-all">
                  Apply Now
                  <ChevronRight className="size-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Success Stories */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-center">Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {successStories.map((story, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="text-xs text-blue-600 font-semibold mb-1">{story.type}</div>
                  <h3 className="font-bold mb-2">{story.name}</h3>
                  <div className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full mb-3">
                    {story.achievement}
                  </div>
                  <p className="text-sm text-gray-600 italic">"{story.testimonial}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="font-bold mb-2">Submit Application</h3>
              <p className="text-sm text-gray-600">Fill out the partnership form with your details</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="font-bold mb-2">Verification</h3>
              <p className="text-sm text-gray-600">Our team reviews and verifies your information</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="font-bold mb-2">Setup Profile</h3>
              <p className="text-sm text-gray-600">Complete your profile and upload photos</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="font-bold mb-2">Go Live!</h3>
              <p className="text-sm text-gray-600">Start receiving bookings and growing your business</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 md:p-12 text-white text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Join hundreds of successful partners who are growing their business with Sportstik
          </p>
          <button className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors font-bold text-lg">
            Become a Partner Today
          </button>
        </div>

        {/* Contact Section */}
        <div className="bg-white rounded-xl p-8 text-center">
          <h2 className="text-xl font-bold mb-4">Have Questions?</h2>
          <p className="text-gray-600 mb-4">
            Our partnership team is here to help you get started
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:partners@sportstik.com"
              className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              Email Us
            </a>
            <a
              href="tel:+911234567890"
              className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              Call Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
