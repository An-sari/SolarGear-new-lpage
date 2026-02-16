
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Sun, 
  Battery, 
  Zap, 
  ShieldCheck, 
  MessageCircle, 
  CheckCircle2, 
  ArrowRight, 
  Home, 
  MapPin,
  Phone,
  User,
  Star,
  ChevronDown,
  HelpCircle,
  Clock,
  Award,
  Truck
} from 'lucide-react';

// --- Types ---
type Package = {
  id: string;
  name: string;
  description: string;
  components: string[];
  suitability: string;
  benefits: string;
  priceTag: string;
};

type Testimonial = {
  id: number;
  name: string;
  location: string;
  quote: string;
  savings: string;
};

type FAQ = {
  question: string;
  answer: string;
};

// --- Data ---
const SOLAR_PACKAGES: Package[] = [
  {
    id: 'starter',
    name: 'Starter Home Kit',
    description: 'Perfect for small apartments and essential power needs.',
    components: ['2x 300W Panels', '1.5kVA Hybrid Inverter', '1.2kWh Lithium Battery'],
    suitability: '1-2 Bedroom Homes',
    benefits: 'Powers Lights, TV, Wi-Fi & Charging. Zero blackouts for essentials.',
    priceTag: 'Ksh 120,000'
  },
  {
    id: 'family',
    name: 'Family Power Pack',
    description: 'The ultimate solution for reliable family living.',
    components: ['4x 450W Panels', '3kVA Hybrid Inverter', '5kWh Lithium Battery'],
    suitability: '3-4 Bedroom Homes',
    benefits: 'Powers Fridge, Iron Box, TV, Lights & Electronics. Save 70% on KPLC.',
    priceTag: 'Ksh 280,000'
  },
  {
    id: 'estate',
    name: 'Estate Pro Max',
    description: 'Full energy independence for large homes and estates.',
    components: ['10x 550W Panels', '8kVA Hybrid Inverter', '10kWh Lithium Battery'],
    suitability: '5+ Bedroom Estates',
    benefits: 'Powers Water Pump, Microwave, AC, and more. 100% Off-grid capable.',
    priceTag: 'Ksh 650,000'
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'John M.',
    location: 'Nairobi',
    quote: "The blackouts in Syokimau were constant. Since Solargear installed our Family Pack, my kids study without interruption and our monthly bill dropped from 6k to 400 Ksh.",
    savings: 'Saved 90% on Bills'
  },
  {
    id: 2,
    name: 'Sarah W.',
    location: 'Machakos',
    quote: "I run a home office and power stability is everything. The installation was done in one day and the support team is always available on WhatsApp.",
    savings: 'Reliable Home Office'
  },
  {
    id: 3,
    name: 'Samuel K.',
    location: 'Nakuru',
    quote: "Best investment for my retirement home. I don't even think about power anymore. It just works. Highly recommend the Starter Kit for anyone starting out.",
    savings: 'Zero Maintenance Stress'
  }
];

const FAQS: FAQ[] = [
  {
    question: "How much will I really save on my KPLC bill?",
    answer: "Most of our customers see a 70% to 90% reduction in their monthly bills. By using solar power during the day and battery storage at night, you only rely on the grid for heavy peaks."
  },
  {
    question: "What happens during a blackout?",
    answer: "Our systems switch to battery power automatically and instantly (less than 10ms). Your TV, Wi-Fi, and lights will keep running without interruption."
  },
  {
    question: "Does the system work when it's cloudy?",
    answer: "Yes. While efficiency is lower, modern panels still generate electricity from ambient light. Batteries provide a buffer for these periods."
  },
  {
    question: "What kind of maintenance is required?",
    answer: "Solar is very low maintenance. We recommend simple cleaning of panels every 3-6 months to remove dust."
  },
  {
    question: "How long is the warranty on the kits?",
    answer: "We offer a 5-year comprehensive warranty on Inverters and Batteries, and a 25-year performance warranty on solar panels."
  }
];

const WHATSAPP_NUMBER = "254700000000"; 
const PREFILLED_MSG = encodeURIComponent("Hi Solargear! I'm interested in a solar kit for my home in Kenya. Could you provide more details and a quote?");

// --- Components ---

const TopBanner = () => (
  <div className="bg-emerald-600 text-white text-center py-2 px-4 text-sm font-bold animate-pulse">
    ⚡ Limited Time: Free Site Assessment in Nairobi & Environs!
  </div>
);

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50">
    <TopBanner />
    <div className="bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-amber-400 p-2 rounded-xl shadow-lg shadow-amber-200">
            <Sun className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black text-gray-900 tracking-tight">SOLAR<span className="text-emerald-600 italic">GEAR</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-semibold text-gray-600">
          <a href="#why" className="hover:text-emerald-600 transition-colors">Why Us</a>
          <a href="#packages" className="hover:text-emerald-600 transition-colors">Packages</a>
          <a href="#testimonials" className="hover:text-emerald-600 transition-colors">Success Stories</a>
          <a href="#quote" className="bg-emerald-600 text-white px-6 py-2.5 rounded-2xl hover:bg-emerald-700 transition-all shadow-lg hover:scale-105 active:scale-95">Free Quote</a>
        </div>
      </div>
    </div>
  </nav>
);

const WhatsAppButton = () => (
  <a 
    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${PREFILLED_MSG}`}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-8 right-8 z-[60] bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center group"
    aria-label="Chat on WhatsApp"
  >
    <div className="absolute -top-12 right-0 bg-white text-gray-800 px-3 py-1 rounded-lg text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-gray-100">
      Chat with us! 🇰🇪
    </div>
    <MessageCircle className="w-8 h-8" />
    <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></span>
  </a>
);

const FAQItem: React.FC<{ faq: FAQ, isOpen: boolean, onClick: () => void }> = ({ faq, isOpen, onClick }) => (
  <div className="border-b border-gray-100 last:border-0">
    <button 
      onClick={onClick}
      className="w-full py-6 flex items-center justify-between gap-4 text-left hover:text-emerald-600 transition-colors group"
    >
      <span className="text-lg font-bold text-gray-800 group-hover:text-emerald-600">{faq.question}</span>
      <div className={`p-1 rounded-full bg-slate-50 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-emerald-50 text-emerald-600' : 'text-gray-400'}`}>
        <ChevronDown className="w-5 h-5" />
      </div>
    </button>
    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}>
      <p className="text-gray-600 leading-relaxed text-base">
        {faq.answer}
      </p>
    </div>
  </div>
);

const App: React.FC = () => {
  const [showThankYou, setShowThankYou] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', location: '', package: 'starter' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowThankYou(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  if (showThankYou) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-xl w-full bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-12 text-center animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h1 className="text-4xl font-black mb-4">You're All Set!</h1>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Thank you for choosing Solargear. Our expert team will contact you within the next 2 hours to discuss your home solar solution.
          </p>
          <div className="space-y-4">
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${PREFILLED_MSG}`}
              className="w-full flex items-center justify-center gap-2 bg-green-500 text-white font-bold py-4 rounded-2xl hover:bg-green-600 transition-all shadow-lg active:scale-95"
            >
              <MessageCircle className="w-6 h-6" />
              Start WhatsApp Chat Now
            </a>
            <button 
              onClick={() => setShowThankYou(false)}
              className="text-emerald-600 font-semibold hover:underline"
            >
              Back to Homepage
            </button>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-100 flex items-center justify-center gap-4 text-sm text-gray-500">
            <ShieldCheck className="w-5 h-5" />
            <span>Authorized Solargear Partner • Kenya</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 md:pt-56 md:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-amber-100 rounded-full blur-[100px] opacity-40"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-emerald-50 rounded-full blur-[100px] opacity-40"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-3/5 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-xs font-black mb-8 border border-emerald-100 uppercase tracking-widest">
                <MapPin className="w-4 h-4" />
                #1 Home Solar Provider in Kenya
              </div>
              <h1 className="text-6xl md:text-7xl font-black leading-[1.1] mb-8 tracking-tight text-slate-900">
                Switch to Solar. <br/>Save <span className="text-emerald-600">90%</span> on Bills.
              </h1>
              <p className="text-xl text-gray-500 mb-10 max-w-2xl leading-relaxed">
                Empower your home with Solargear. High-efficiency kits, same-day installation, and lifetime support. Energy independence starts here.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
                <a href="#quote" className="w-full sm:w-auto bg-emerald-600 text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200 hover:-translate-y-1 flex items-center justify-center gap-2">
                  Calculate My Savings
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a href="#why" className="w-full sm:w-auto bg-white text-gray-700 border-2 border-gray-100 px-10 py-5 rounded-2xl text-lg font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                  Learn More
                </a>
              </div>
            </div>
            <div className="md:w-2/5 w-full">
              <div className="relative">
                <div className="absolute -inset-4 bg-emerald-50 rounded-[3rem] rotate-3 blur-md opacity-70"></div>
                <img 
                  src="https://images.unsplash.com/photo-1508514171902-b72d4627c5e2?auto=format&fit=crop&q=80&w=800" 
                  alt="Modern Solar Installation in Nairobi" 
                  className="relative rounded-[2.5rem] shadow-2xl w-full h-[550px] object-cover border-4 border-white"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Trust Pillars */}
      <section id="why" className="py-24 border-y border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-sm">
                <Award className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold mb-2">Premium Tech</h4>
              <p className="text-gray-500 text-sm">Tier-1 solar panels and lithium batteries.</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-sm">
                <Truck className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold mb-2">Fast Install</h4>
              <p className="text-gray-500 text-sm">Installed and powered in under 48 hours.</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-sm">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold mb-2">5 Year Warranty</h4>
              <p className="text-gray-500 text-sm">Full coverage on inverters and batteries.</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-slate-50 text-slate-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-sm">
                <Clock className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold mb-2">24/7 Support</h4>
              <p className="text-gray-500 text-sm">Always available on WhatsApp & Phone.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Optimized <span className="text-emerald-600">Solar Kits</span></h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Engineered for the Kenyan grid. Choose a package that fits your family's needs.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {SOLAR_PACKAGES.map((pkg) => (
              <div key={pkg.id} className="bg-white rounded-[2.5rem] p-8 shadow-sm hover:shadow-2xl transition-all border border-gray-100 group flex flex-col">
                <div className="mb-6">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    {pkg.id === 'starter' ? <Home /> : pkg.id === 'family' ? <Zap /> : <Battery />}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{pkg.description}</p>
                </div>
                
                <div className="space-y-4 mb-8 flex-grow">
                  <div className="text-emerald-700 font-bold text-xs uppercase tracking-widest">Specifications:</div>
                  <ul className="space-y-3">
                    {pkg.components.map((comp, i) => (
                      <li key={i} className="flex items-center gap-3 text-gray-700">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        <span className="text-sm font-semibold">{comp}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 border-t border-dashed border-gray-200">
                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Best For</div>
                    <div className="font-bold text-gray-800">{pkg.suitability}</div>
                  </div>
                  <div className="bg-amber-50/50 p-4 rounded-2xl text-xs font-bold text-amber-900 border border-amber-100 leading-relaxed italic">
                    {pkg.benefits}
                  </div>
                </div>
                
                <div className="mt-auto">
                  <div className="text-3xl font-black text-slate-900 mb-6">{pkg.priceTag}</div>
                  <button 
                    onClick={() => {
                      setFormData({...formData, package: pkg.id});
                      document.getElementById('quote')?.scrollIntoView({behavior: 'smooth'});
                    }}
                    className="w-full py-4 rounded-2xl border-2 border-emerald-600 text-emerald-600 font-bold hover:bg-emerald-600 hover:text-white transition-all shadow-md active:scale-95"
                  >
                    Select Plan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-black mb-4">Happy <span className="text-amber-500">Kenyan</span> Homes</h2>
              <p className="text-gray-500 text-lg">Real stories from our clients who have achieved energy independence.</p>
            </div>
            <div className="flex items-center gap-3 bg-emerald-50 px-6 py-3 rounded-2xl text-emerald-700 font-black text-xs uppercase tracking-widest">
              <Star className="w-4 h-4 fill-emerald-700" />
              Verified Performance
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-slate-50 rounded-[2rem] p-8 relative overflow-hidden group hover:-translate-y-2 transition-all duration-300">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-gray-700 text-lg leading-relaxed mb-8 italic">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center font-bold text-emerald-600 shadow-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{t.name}, {t.location}</div>
                    <div className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">{t.savings}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-slate-50/50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-full text-xs font-black mb-4 uppercase tracking-widest">
              <HelpCircle className="w-4 h-4" />
              Support Center
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Common <span className="text-emerald-600">Questions</span></h2>
            <p className="text-gray-500 text-lg">Find quick answers about our products and installation.</p>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-100">
            {FAQS.map((faq, index) => (
              <FAQItem 
                key={index} 
                faq={faq} 
                isOpen={openFaqIndex === index} 
                onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="quote" className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="bg-white rounded-[3rem] shadow-3xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/2 p-8 md:p-16 bg-emerald-50/50 border-r border-gray-100">
              <h2 className="text-4xl font-black mb-6">Ready to <span className="text-emerald-600">Switch?</span></h2>
              <p className="text-gray-600 text-lg mb-10 leading-relaxed">Fill out the form below and our solar expert will contact you with a custom quote within 2 hours.</p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-2xl text-emerald-600 shadow-sm border border-emerald-50">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Direct Support</div>
                    <div className="text-gray-500 font-medium">+254 700 000 000</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-2xl text-amber-600 shadow-sm border border-amber-50">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Site Assessment</div>
                    <div className="text-gray-500 font-medium">Free inspection in Nairobi Metro</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-2xl text-blue-600 shadow-sm border border-blue-50">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">EPRA Certified</div>
                    <div className="text-gray-500 font-medium">Licensed Solar Installers</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="md:w-1/2 p-8 md:p-16 bg-white">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-[0.2em]">Your Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Jane Kamau"
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-emerald-500 focus:outline-none transition-all placeholder:text-gray-300 font-medium"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-[0.2em]">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="0712 345 678"
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-emerald-500 focus:outline-none transition-all placeholder:text-gray-300 font-medium"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-[0.2em]">Your Location</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Karen, Nairobi"
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-emerald-500 focus:outline-none transition-all placeholder:text-gray-300 font-medium"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-[0.2em]">Preferred Package</label>
                  <select 
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-emerald-500 focus:outline-none transition-all cursor-pointer font-bold text-gray-700"
                    value={formData.package}
                    onChange={(e) => setFormData({...formData, package: e.target.value})}
                  >
                    <option value="starter">Starter Home Kit</option>
                    <option value="family">Family Power Pack</option>
                    <option value="estate">Estate Pro Max</option>
                  </select>
                </div>
                <button 
                  disabled={isSubmitting}
                  className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl text-lg hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 disabled:opacity-50 flex items-center justify-center gap-3 active:scale-[0.98]"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Processing...
                    </>
                  ) : (
                    "Claim My Free Quote"
                  )}
                </button>
                <p className="text-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  Secure & Confidential • No Spam
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
            <div className="max-w-xs">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-amber-400 p-2 rounded-xl text-white">
                  <Sun className="w-6 h-6" />
                </div>
                <span className="text-2xl font-black">SOLAR<span className="text-emerald-600 italic">GEAR</span></span>
              </div>
              <p className="text-gray-500 leading-relaxed mb-6 font-medium">
                Leading Kenya's energy transition with affordable, high-quality home solar kits.
              </p>
              <div className="flex gap-4">
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center hover:bg-emerald-100 hover:text-emerald-600 transition-colors shadow-sm"><MessageCircle className="w-5 h-5" /></a>
                <a href="tel:+254700000000" className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center hover:bg-emerald-100 hover:text-emerald-600 transition-colors shadow-sm"><Phone className="w-5 h-5" /></a>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 flex-grow max-w-2xl">
              <div>
                <h4 className="font-black text-xs uppercase tracking-widest mb-6 text-gray-400">Products</h4>
                <ul className="space-y-4 text-gray-600 font-bold text-sm">
                  <li className="hover:text-emerald-600 cursor-pointer">Starter Kit</li>
                  <li className="hover:text-emerald-600 cursor-pointer">Family Pack</li>
                  <li className="hover:text-emerald-600 cursor-pointer">Estate Pro</li>
                  <li className="hover:text-emerald-600 cursor-pointer">Lithium Batteries</li>
                </ul>
              </div>
              <div>
                <h4 className="font-black text-xs uppercase tracking-widest mb-6 text-gray-400">Company</h4>
                <ul className="space-y-4 text-gray-600 font-bold text-sm">
                  <li className="hover:text-emerald-600 cursor-pointer">About Us</li>
                  <li className="hover:text-emerald-600 cursor-pointer">Success Stories</li>
                  <li className="hover:text-emerald-600 cursor-pointer">Process</li>
                  <li className="hover:text-emerald-600 cursor-pointer">Warranty</li>
                </ul>
              </div>
              <div className="col-span-2 md:col-span-1">
                <h4 className="font-black text-xs uppercase tracking-widest mb-6 text-gray-400">Contact</h4>
                <ul className="space-y-4 text-gray-600 font-bold text-sm">
                  <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-emerald-500" /> Nairobi, Kenya</li>
                  <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-emerald-500" /> +254 700 000</li>
                  <li className="hover:text-emerald-600 cursor-pointer text-emerald-600">WhatsApp Live</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black uppercase tracking-widest text-gray-400">
            <div>© {new Date().getFullYear()} Solargear Kenya. Reliable Energy for Every Home.</div>
            <div className="flex gap-8">
              <span className="hover:text-emerald-600 cursor-pointer">Terms</span>
              <span className="hover:text-emerald-600 cursor-pointer">Privacy</span>
              <span className="hover:text-emerald-600 cursor-pointer">Cookies</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(<App />);
}
