import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <div>
              <h1 className="font-bold text-lg text-gray-900">TNPSC & SSC</h1>
              <p className="text-xs text-gray-600">Education App</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#features" className="text-gray-600 hover:text-blue-600 transition">Features</a>
            <a href="#exams" className="text-gray-600 hover:text-blue-600 transition">Exams</a>
            <a href="#pricing" className="text-gray-600 hover:text-blue-600 transition">Pricing</a>
            <Link href="/auth/login" className="text-blue-600 hover:text-blue-700 font-medium transition">Login</Link>
            <Link href="/auth/signup" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">Get Started</Link>
          </nav>
          <Link href="/auth/signup" className="md:hidden bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium mb-6">
              🎯 Complete Exam Preparation Platform
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Master TNPSC & SSC <br />
              <span className="text-blue-600">Exams with Confidence</span>
            </h2>
            <p className="text-xl text-gray-600 mb-4">
              தமிழ்நாடு பொது சேவை தேர்வுகளுக்கான முழுமையான தயாரிப்பு மையம்
            </p>
            <p className="text-lg text-gray-600 mb-8">
              40,000+ questions • Tamil & English • Mock Tests • Previous Year Papers
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/auth/signup" className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg hover:shadow-xl text-center">
                Start Free Trial
              </Link>
              <Link href="/tests" className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition text-center">
                Browse Tests
              </Link>
            </div>
            <div className="mt-12 flex items-center space-x-8">
              <div>
                <p className="text-3xl font-bold text-gray-900">15.88L+</p>
                <p className="text-sm text-gray-600">Active Candidates</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">40,000+</p>
                <p className="text-sm text-gray-600">Questions</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">4.8⭐</p>
                <p className="text-sm text-gray-600">User Rating</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 shadow-2xl">
              <div className="bg-white rounded-xl p-6 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900">Today's Progress</h3>
                  <span className="text-green-600 font-semibold">75%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{width: '75%'}}></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
                  <p className="text-sm opacity-80">Questions Solved</p>
                  <p className="text-2xl font-bold">250</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
                  <p className="text-sm opacity-80">Accuracy</p>
                  <p className="text-2xl font-bold">82%</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
                  <p className="text-sm opacity-80">Tests Taken</p>
                  <p className="text-2xl font-bold">15</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
                  <p className="text-sm opacity-80">Rank</p>
                  <p className="text-2xl font-bold">#342</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Succeed
            </h3>
            <p className="text-lg text-gray-600">
              Comprehensive features designed for your exam success
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "📚",
                title: "40,000+ Questions",
                titleTamil: "40,000+ கேள்விகள்",
                desc: "Comprehensive question bank covering all subjects and topics"
              },
              {
                icon: "🌐",
                title: "Bilingual Support",
                titleTamil: "இருமொழி ஆதரவு",
                desc: "Complete content in Tamil & English for better understanding"
              },
              {
                icon: "⏱️",
                title: "Mock Tests",
                titleTamil: "மாதிரி தேர்வுகள்",
                desc: "Real exam simulation with timer and instant results"
              },
              {
                icon: "📊",
                title: "Progress Tracking",
                titleTamil: "முன்னேற்றம்",
                desc: "Detailed analytics and performance insights"
              },
              {
                icon: "📖",
                title: "Study Materials",
                titleTamil: "படிப்பு பொருட்கள்",
                desc: "PDFs, notes, and comprehensive study resources"
              },
              {
                icon: "📰",
                title: "Current Affairs",
                titleTamil: "நடப்பு நிகழ்வுகள்",
                desc: "Daily updates on important current events"
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="font-bold text-lg text-gray-900 mb-1">{feature.title}</h4>
                <p className="text-sm text-blue-600 mb-2">{feature.titleTamil}</p>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exams Section */}
      <section id="exams" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Exams We Cover
            </h3>
            <p className="text-lg text-gray-600">
              Complete preparation for all major government exams
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: "TNPSC Group 1", nameTamil: "குரூப் 1", color: "blue" },
              { name: "TNPSC Group 2", nameTamil: "குரூப் 2", color: "green" },
              { name: "TNPSC Group 4", nameTamil: "குரூப் 4", color: "purple" },
              { name: "VAO", nameTamil: "வாவ்", color: "orange" },
              { name: "SSC CGL", nameTamil: "SSC CGL", color: "red" },
              { name: "SSC CHSL", nameTamil: "SSC CHSL", color: "indigo" },
              { name: "Group 2A", nameTamil: "குரூப் 2A", color: "pink" },
              { name: "Previous Years", nameTamil: "முந்தைய ஆண்டுகள்", color: "teal" }
            ].map((exam, idx) => (
              <div key={idx} className={`bg-${exam.color}-50 border-2 border-${exam.color}-200 rounded-xl p-6 hover:shadow-lg transition cursor-pointer`}>
                <h4 className="font-bold text-lg text-gray-900 mb-1">{exam.name}</h4>
                <p className="text-sm text-gray-600">{exam.nameTamil}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-20">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Start Your Journey to Success
          </h3>
          <p className="text-xl text-blue-100 mb-8">
            Join 15.88 lakh+ candidates preparing for government exams
          </p>
          <Link href="/auth/signup" className="inline-block bg-white text-blue-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition shadow-xl">
            Get Started Free →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold text-white mb-4">TNPSC & SSC App</h4>
              <p className="text-sm">Complete preparation platform for Tamil Nadu government exams.</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Exams</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">TNPSC Group 1</a></li>
                <li><a href="#" className="hover:text-white">TNPSC Group 2</a></li>
                <li><a href="#" className="hover:text-white">TNPSC Group 4</a></li>
                <li><a href="#" className="hover:text-white">SSC Exams</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Study Materials</a></li>
                <li><a href="#" className="hover:text-white">Mock Tests</a></li>
                <li><a href="#" className="hover:text-white">Current Affairs</a></li>
                <li><a href="#" className="hover:text-white">Previous Papers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2025 TNPSC & SSC Education App. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
