import React, { useState, useEffect } from 'react';
import { Menu, X, Home, FileText, Building, HelpCircle, Info, Mail, ChevronRight, CheckCircle, Users, TrendingUp, Shield } from 'lucide-react';

export default function LoanLens() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'loan-types', 'how-we-work', 'about', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  const navLinks = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'eligibility', label: 'Eligibility Tool', icon: CheckCircle },
    { id: 'loan-types', label: 'Loan Types', icon: FileText },
    { id: 'how-we-work', label: 'How We Work?', icon: HelpCircle },
    { id: 'about', label: 'About Us', icon: Info },
    { id: 'contact', label: 'Contact Us', icon: Mail }
  ];

  const loanTypes = [
    {
      title: 'Personal Loan',
      description: 'Quick loans for personal expenses with flexible repayment terms',
      icon: Users
    },
    {
      title: 'Home Loan',
      description: 'Affordable home financing with competitive interest rates',
      icon: Building
    },
    {
      title: 'Business Loan',
      description: 'Fuel your business growth with tailored financing solutions',
      icon: TrendingUp
    }
  ];

  const workSteps = [
    {
      step: '01',
      title: 'Enter Your Profile',
      description: 'Provide basic information about your income, employment, and credit history'
    },
    {
      step: '02',
      title: 'Instant Eligibility Check',
      description: 'Our rule-based system instantly evaluates your eligibility across multiple loan types'
    },
    {
      step: '03',
      title: 'Smart Matching & Analysis',
      description: 'We analyze your profile and match you with the most suitable loan products'
    },
    {
      step: '04',
      title: 'Personalized Recommendations',
      description: 'Receive tailored loan recommendations with approval probability insights'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <button onClick={() => scrollToSection('home')} className="text-2xl font-bold text-black hover:text-sky-500 transition-colors">
                LoanLens
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-black font-medium hover:text-sky-500 transition-colors relative pb-1 ${
                    activeSection === link.id ? 'text-sky-500' : ''
                  }`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-500"></span>
                  )}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-black hover:text-sky-500 transition-colors"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`flex items-center space-x-3 w-full px-4 py-2 rounded-lg text-left transition-colors ${
                    activeSection === link.id
                      ? 'bg-sky-50 text-sky-500'
                      : 'text-black hover:bg-gray-50'
                  }`}
                >
                  <link.icon size={20} />
                  <span className="font-medium">{link.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-sky-50 via-white to-sky-50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-6">
            Smart Loan Eligibility &<br />Recommendation Platform
          </h1>
          <p className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto mb-10">
            Check your loan eligibility instantly using rule-based logic. Understand approval chances and get suitable loan recommendations before applying.
          </p>
          <button 
            onClick={() => scrollToSection('eligibility')}
            className="bg-black text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-sky-500 transition-colors shadow-lg hover:shadow-xl"
          >
            Check Eligibility
          </button>
        </div>
      </section>

      {/* Eligibility Tool Section */}
      <section id="eligibility" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">Eligibility Tool</h2>
            <p className="text-lg text-gray-700">Quick and accurate eligibility assessment</p>
          </div>
          <div className="bg-gradient-to-br from-sky-400 to-sky-500 rounded-2xl p-8 sm:p-12 text-white text-center">
            <Shield size={64} className="mx-auto mb-6 opacity-90" />
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">Check Your Loan Eligibility</h3>
            <p className="text-lg mb-8 opacity-90">Get instant results based on your profile and financial information</p>
            <button className="bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Start Assessment
            </button>
          </div>
        </div>
      </section>

      {/* Supported Loan Types Section */}
      <section id="loan-types" className="py-20 px-4 sm:px-6 lg:px-8 bg-sky-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">Supported Loan Types</h2>
            <p className="text-lg text-gray-700">Find the perfect loan product for your needs</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {loanTypes.map((loan, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                <div className="bg-sky-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <loan.icon size={32} className="text-sky-500" />
                </div>
                <h3 className="text-xl font-bold text-black mb-3">{loan.title}</h3>
                <p className="text-gray-700 mb-6">{loan.description}</p>
                <button className="text-sky-500 font-semibold hover:text-sky-600 flex items-center transition-colors">
                  Check Eligibility <ChevronRight size={20} className="ml-1" />
                </button>
              </div>
            ))}
          </div>
          <div className="text-center">
            <button className="text-sky-500 font-semibold hover:text-sky-600 flex items-center mx-auto transition-colors">
              View More Loan Types <ChevronRight size={20} className="ml-1" />
            </button>
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section id="how-we-work" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">How We Work?</h2>
            <p className="text-lg text-gray-700">Simple steps to get your loan recommendation</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {workSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-sky-50 rounded-xl p-6 hover:bg-sky-100 transition-colors border border-sky-100">
                  <div className="text-5xl font-bold text-sky-200 mb-4">{step.step}</div>
                  <h3 className="text-xl font-bold text-black mb-3">{step.title}</h3>
                  <p className="text-gray-700">{step.description}</p>
                </div>
                {index < workSteps.length - 1 && (
                  <ChevronRight className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-sky-300" size={32} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-sky-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-6">About Us</h2>
          <p className="text-lg text-gray-700 mb-6">
            LoanLens is a smart loan eligibility and recommendation platform designed to simplify the loan application process. Using advanced rule-based logic, we instantly evaluate your eligibility across multiple loan types and provide personalized recommendations.
          </p>
          <p className="text-lg text-gray-700 mb-6">
            Our platform is beginner-friendly and eliminates the complexity of traditional banking processes. We help you understand your approval chances before you apply, saving you time and improving your chances of success.
          </p>
          <p className="text-lg text-gray-700">
            With transparent criteria and instant results, LoanLens empowers you to make informed financial decisions with confidence.
          </p>
        </div>
      </section>

      {/* Contact Us Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">Contact Us</h2>
            <p className="text-lg text-gray-700">Have questions? We'd love to hear from you</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-sky-50 rounded-xl p-8 border border-sky-100">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-black mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-black mb-2">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all"
                    placeholder="+91 00000 00000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-black mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Form submitted! In production, this would send your message.');
                  }}
                  className="w-full bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-sky-500 transition-colors"
                >
                  Send
                </button>
              </div>
            </div>

            {/* Contact Details */}
            <div className="flex flex-col justify-center space-y-6">
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Email</h3>
                <p className="text-gray-700">support@loanlens.com</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Phone</h3>
                <p className="text-gray-700">+91 98765 43210</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Address</h3>
                <p className="text-gray-700">
                  123 Finance Street<br />
                  Mumbai, Maharashtra 400001<br />
                  India
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">© 2024 LoanLens. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}