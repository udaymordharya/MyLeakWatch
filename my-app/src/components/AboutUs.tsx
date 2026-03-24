import { useState } from 'react';
import { LucideImagePlus, LucideLockKeyhole, Brain, LucideMailSearch, LucidePhoneCall, MonitorSmartphoneIcon, LucideKeyRound, LucideBookOpenText, X, ChevronRight } from 'lucide-react';

const AboutUs = () => {
  const [selectedFeature, setSelectedFeature] = useState<any>(null);

  const features = [
    {
      icon: LucideMailSearch,
      title: 'Email breach check',
      description: 'Fast lookups powered by licensed breach data and HIBP-compatible endpoints.',
      details: [
        'Instantly search through billions of compromised records from known data breaches.',
        'Uses k-Anonymity to protect your privacy during searches.',
        'Provides detailed information on what data was compromised (e.g., passwords, phone numbers).',
        'Real-time alerts for new breaches involving your email.'
      ]
    },
    {
      icon: LucideImagePlus,
      title: 'Image search',
      description: 'Reverse image scanning to spot unauthorized reuse of photos/avatars.',
      details: [
        'Upload an image to scan the open web and dark web for unauthorized usage.',
        'Uses advanced perceptual hashing technology to find modified or cropped versions.',
        'Integration with major search providers and social media platforms.',
        'Receive takedown assistance resources if your content is found where it shouldn\'t be.'
      ]
    },
    {
      icon: LucideLockKeyhole,
      title: 'Password management',
      description: 'Securely save passwords in an encrypted vault and access them with OTP.',
      details: [
        'Zero-knowledge encryption ensuring only you can access your stored passwords.',
        'Cross-device synchronization for seamless access on mobile and desktop.',
        'Built-in strong password generator.',
        'Two-factor authentication (2FA) support via email OTP for added security.'
      ]
    },
    {
      icon: Brain,
      title: 'Chat with AI',
      description: 'On‑site assistant that explains breach results and prioritizes what to fix.',
      details: [
        'Personalized security advice based on your specific breach exposure.',
        'Explains technical jargon in plain language.',
        'Step-by-step guidance on how to secure compromised accounts.',
        'Available 24/7 to answer your cybersecurity questions.'
      ]
    },
    {
      icon: LucideKeyRound,
      title: 'Password Checker',
      description: 'Instantly evaluate password strength and reuse with local hashing.',
      details: [
        'Analyzes password entropy and complexity.',
        'Checks against a database of commonly used and leaked passwords.',
        'All processing happens locally in your browser - your password never leaves your device.',
        'Suggestions for making your passwords stronger and easier to remember.'
      ]
    },
    {
      icon: LucideBookOpenText,
      title: 'Docs',
      description: 'Quick guides on breaches, prevention, and post-incident steps.',
      details: [
        'Comprehensive library of articles on cybersecurity best practices.',
        'Guides on how to enable 2FA on popular services.',
        'Checklists for securing your digital footprint.',
        'Regularly updated with information on the latest threats and vulnerabilities.'
      ]
    },
    {
      icon: LucidePhoneCall,
      title: 'Contact Support',
      description: 'Reach the team via form or email for issues and security disclosures.',
      details: [
        'Dedicated support team for urgent security concerns.',
        'Assistance with understanding complex breach reports.',
        'Channel for reporting vulnerabilities or new data leaks.',
        'Priority support for verified victims of identity theft.'
      ]
    },
    {
      icon: MonitorSmartphoneIcon,
      title: 'Responsive Design',
      description: 'Optimized for mobile, tablet, and desktop with accessible controls.',
      details: [
        'Fluid layout that adapts to any screen size.',
        'Touch-optimized interface for mobile users.',
        'High contrast modes and accessibility compliance.',
        'Fast loading times even on slower mobile networks.'
      ]
    },
  ];

  return (
    <section id="about" className="py-20 bg-[#0b0f1a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            About <span className="text-blue-400">My</span>LeakWatch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            MyLeakWatch is a free resource for anyone to quickly assess if they may have been
            put at risk due to an online account of theirs having been compromised or "pwned" in a data breach.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-blue-900/30 to-cyan-900/30 rounded-2xl p-8 mb-16 border border-blue-500/20">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              We believe that everyone deserves to know when their personal information has been exposed
              in data breaches. Our platform provides this crucial information for free, helping
              people protect themselves online and make informed decisions about their digital security.
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              onClick={() => setSelectedFeature(feature)}
              className="bg-slate-700/50 backdrop-blur-sm rounded-xl p-6 border border-slate-600/50 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer group"
            >
              <feature.icon className="h-12 w-12 text-blue-400 mb-4 group-hover:text-cyan-400 transition-colors" />
              <h4 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-300 transition-colors">{feature.title}</h4>
              <p className="text-gray-300 leading-relaxed text-sm">{feature.description}</p>
              <div className="mt-4 flex items-center text-blue-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <ChevronRight className="h-4 w-4 ml-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="bg-slate-700/30 rounded-2xl p-8 border border-slate-600/30">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-6 text-center">How It Started</h3>
            <div className="prose prose-lg prose-invert max-w-none">
              <p className="text-gray-300 mb-6 leading-relaxed">
                MyLeakWatch began as a personal initiative to combat the growing threat of data breaches and unauthorized
                image leaks online, inspired by tools like Have I Been Pwned but designed with a broader scope to include
                visual content monitoring. The project was conceived to empower users with real-time alerts and actionable
                insights when their personal data or images appear in compromised databases or surface on the web without consent.
              </p>
              <p className="text-gray-300 mb-6 leading-relaxed">
                The idea emerged from recognizing gaps in existing breach detection services, which often focus solely on email
                and password leaks while overlooking image-based exposure. With increasing incidents of deepfakes, non-consensual sharing, and social media leaks, the need for a tool that
                could proactively scan and notify users about leaked visual content became evident.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Details Modal */}
      {selectedFeature && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedFeature(null)}>
          <div
            className="bg-slate-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 border border-slate-600 shadow-2xl relative animate-in fade-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedFeature(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>

            <div className="flex items-center mb-6">
              <div className="p-3 bg-blue-500/10 rounded-lg mr-4">
                <selectedFeature.icon className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">{selectedFeature.title}</h3>
            </div>

            <p className="text-lg text-gray-300 mb-6 leading-relaxed border-b border-slate-700 pb-6">
              {selectedFeature.description}
            </p>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-blue-300 mb-2">Key Features:</h4>
              <ul className="space-y-3">
                {selectedFeature.details.map((detail: string, idx: number) => (
                  <li key={idx} className="flex items-start text-gray-300">
                    <ChevronRight className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={() => setSelectedFeature(null)}
                className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors font-medium border border-slate-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AboutUs;