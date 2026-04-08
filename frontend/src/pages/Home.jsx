import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, ShieldCheck, Zap, Sliders, PiggyBank, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Rocket, Timer, Settings, Wallet } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = ["/slider1.jpg", "/slider2.jpg"];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const featureCards = [
    { icon: <Rocket size={34} className="text-brand-orange" />, title: "Easy Process", desc: "Digital verification and instant policy issuance with minimal documentation." },
    { icon: <Timer size={34} className="text-brand-teal" />, title: "Fast Delivery", desc: "Get your policy documents instantly via email and WhatsApp." },
    { icon: <Settings size={34} className="text-brand-pink" />, title: "Policy Control", desc: "Easily manage, renew or update your policies through our dashboard." },
    { icon: <Wallet size={34} className="text-brand-green" />, title: "Money Saving", desc: "Compare multiple quotes to find the most cost-effective coverage." }
  ];

  const generalServices = [
    "Motor Insurance", "Health Insurance", "Home Insurance", "Travel Insurance", 
    "Marine Insurance", "Burglary Insurance", "Fire & Special Perils", "Credit Insurance"
  ];
  const lifeServices = [
    "Individual Life", "Group Life", "Term Life", "Whole Life", "Child Plans", "ULIP"
  ];

  return (
    <PageTransition>
      <div className="w-full overflow-hidden">
        <Helmet>
          <title>Vemath Bharat - Premium Insurance Solutions</title>
          <meta name="description" content="We're here to assist you with exploring protection. 25+ years experience in the insurance sector." />
        </Helmet>

        {/* Full-Width Image Carousel Hero */}
        <section className="relative w-full bg-slate-900 overflow-hidden group">
          <div className="relative w-full flex">
            {slides.map((slide, idx) => (
              <motion.img
                key={idx}
                src={slide}
                initial={{ opacity: idx === 0 ? 1 : 0 }}
                animate={{ opacity: currentSlide === idx ? 1 : 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className={`w-full h-auto object-contain ${currentSlide === idx ? 'relative z-10' : 'absolute top-0 left-0 w-full h-full object-contain z-0'}`}
                alt={`Vemath Bharat Banner ${idx + 1}`}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"; 
                }}
              />
            ))}
            
            {/* Overlay Navigation Buttons */}
            <div className="absolute inset-0 flex items-center justify-between px-4 sm:px-8 z-20 pointer-events-none">
              <button 
                onClick={prevSlide} 
                className="bg-white/50 hover:bg-white text-slate-900 p-2 sm:p-3 rounded-full backdrop-blur-md transition-all shadow-lg pointer-events-auto opacity-0 group-hover:opacity-100"
                aria-label="Previous Slide"
              >
                <ChevronLeft size={28} />
              </button>
              <button 
                onClick={nextSlide} 
                className="bg-white/50 hover:bg-white text-slate-900 p-2 sm:p-3 rounded-full backdrop-blur-md transition-all shadow-lg pointer-events-auto opacity-0 group-hover:opacity-100"
                aria-label="Next Slide"
              >
                <ChevronRight size={28} />
              </button>
            </div>

            {/* Pagination Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {slides.map((_, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 shadow-sm ${currentSlide === idx ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/80 w-2.5'}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </section>
        {/* About Assist Section */}
        <section className="py-20 bg-white relative z-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              {/* Left Side: Image with Floating Badge */}
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeIn}
                className="lg:w-1/2 relative w-full mt-8 lg:mt-0"
              >
                <div className="relative rounded-none sm:rounded-bl-[4rem] sm:rounded-tr-[4rem] overflow-hidden ml-6 md:ml-12 border-2 border-slate-100 shadow-md">
                  <img 
                    src="/protection_insurance_assist.png" 
                    alt="Insurance Protection Assist" 
                    className="w-full h-[350px] md:h-[450px] object-cover transition-all duration-500 hover:scale-105"
                  />
                  {/* Subtle Text styling overlay from reference image */}
                  <div className="absolute inset-0 bg-black/20 flex flex-col justify-end p-8">
                    <h3 className="text-white font-extrabold text-4xl md:text-5xl drop-shadow-lg opacity-90">
                      TRUSTED
                    </h3>
                    <h3 className="text-white font-black text-3xl md:text-4xl drop-shadow-md">
                      PROTECTION
                    </h3>
                  </div>
                </div>
              </motion.div>

              {/* Right Side: Text Content */}
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeIn}
                className="lg:w-1/2 space-y-8"
              >
                <h2 className="text-4xl md:text-5xl font-extrabold text-purple-900 leading-tight">
                  We're Here To Assist You With Exploring Protection
                </h2>
                <p className="text-xl md:text-2xl text-brand-blue font-medium leading-relaxed">
                  Empowering individuals and organizations with innovative solutions, we ensure protection and peace of mind through trust, transparency, and excellence.
                </p>

                <div className="flex flex-col sm:flex-row gap-8 mt-10">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-brand-blue/10 rounded-xl text-[#000080] shrink-0">
                      <ShieldCheck size={36} strokeWidth={1.5} />
                    </div>
                    <div className="flex items-center">
                      <h4 className="font-extrabold text-[#000080] text-xl leading-tight">Flexible<br/>Insurance Plans</h4>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-brand-blue/10 rounded-xl text-[#000080] shrink-0">
                      <PiggyBank size={36} strokeWidth={1.5} />
                    </div>
                    <div className="flex items-center">
                      <h4 className="font-extrabold text-[#000080] text-xl leading-tight">Money Back<br/>Guarantee</h4>
                    </div>
                  </div>
                </div>

                <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed pt-4">
                  We provide innovative and tailored solutions that prioritize your security and peace of mind, ensuring reliability and excellence every step of the way.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-white relative z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] border-t border-slate-100">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              
              {/* Left Side: Text and Grid */}
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeIn}
                className="lg:w-1/2 space-y-8"
              >
                <h2 className="text-4xl md:text-5xl font-extrabold text-purple-900 leading-tight">
                  Few Reasons Why People Choosing Us!
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  We offer an effortless and transparent process, ensuring peace of mind. With quick delivery and full policy control, you stay in charge. Our affordable solutions help you save more while protecting what matters most. Backed by a mission-driven approach, we're your trusted insurance partner for every stage of life.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                  {featureCards.map((card, idx) => (
                    <motion.div 
                      key={idx}
                      whileHover={{ y: -6, scale: 1.02 }}
                      className="bg-white p-7 rounded-2xl shadow-[0_10px_30px_rgb(0,0,0,0.08)] border-8 border-gray-900/30 hover:shadow-[0_20px_40px_rgb(0,0,0,0.15)] hover:border-gray-900/50 transition-all duration-500 group flex flex-col items-center justify-center text-center"
                    >
                      <div className="mb-4 text-brand-blue group-hover:scale-110 transition-transform duration-500 will-change-transform">
                        {card.icon}
                      </div>
                      <h3 className="text-lg font-bold text-brand-blue">{card.title === "Policy Control" ? "Policy Controlling" : card.title}</h3>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Right Side: Logo Background */}
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeIn}
                className="lg:w-1/2 w-full flex justify-center items-center relative"
              >
                <div className="w-full max-w-lg aspect-square bg-[#faf9f6] rounded-[3rem] flex items-center justify-center p-4 lg:p-12 shadow-inner border border-slate-50 relative overflow-hidden">
                  {/* Logo with transparent background (via multiply) */}
                  <img 
                    src="/logo.jpg" 
                    alt="Vemath Bharat Logo" 
                    className="w-full h-full object-contain mix-blend-multiply drop-shadow-sm scale-100" 
                  />
                </div>
              </motion.div>

            </div>
          </div>
        </section>

      {/* Insurance Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-extrabold text-purple-900 leading-tight mb-4">
                Our Expertise
              </h2>
              <p className="text-slate-600 text-lg">From personal life policies to corporate asset protection, we have solutions tailored for every aspect of your life.</p>
            </div>
            <Link to="/services" className="mt-6 md:mt-0 flex items-center gap-2 text-brand-blue font-bold hover:text-brand-teal transition-colors group">
              View All Details <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* General Insurance */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
              className="bg-gradient-to-br from-slate-900 via-slate-800 to-[#001f3f] text-white rounded-3xl p-8 lg:p-12 shadow-soft hover:shadow-xl transition-shadow relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-brand-teal/20 to-transparent rounded-full blur-3xl opacity-60 pointer-events-none"></div>
              
              <h3 className="text-3xl font-extrabold mb-6 flex items-center gap-3 relative z-10">
                <Shield className="text-brand-teal w-10 h-10" /> General Insurance
              </h3>
              <p className="text-slate-300 mb-8 text-lg relative z-10">Protect your physical assets, business vehicles, and properties from unforeseen emergencies and natural disasters.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-4 relative z-10">
                {generalServices.map((service, idx) => (
                  <Link to={`/services/${service.toLowerCase().replace(/ /g, '-').replace(/&/g, '').replace(/--/g, '-')}`} key={idx} className="flex items-center justify-between px-4 py-3 bg-white/5 hover:bg-white/10 border border-slate-700/50 rounded-xl group/btn transition-all duration-300 shadow-sm">
                    <span className="font-medium text-slate-200 group-hover/btn:text-white transition-colors">{service}</span>
                    <ArrowRight size={16} className="text-brand-teal opacity-50 group-hover/btn:opacity-100 group-hover/btn:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
              <div className="mt-10 relative z-10">
                 <Link to="/services" className="inline-block bg-brand-teal/90 text-white font-bold px-8 py-4 rounded-xl hover:bg-brand-teal transition-colors shadow-lg transform hover:-translate-y-1">
                   Explore General Plans
                 </Link>
              </div>
            </motion.div>

            {/* Life Insurance */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: {opacity:0, y:20}, visible: {opacity:1, y:0, transition: {delay: 0.2}} }}
              className="bg-gradient-to-br from-brand-pink via-brand-purple to-indigo-900 text-white rounded-3xl p-8 lg:p-12 shadow-soft relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-white/20 transition-colors pointer-events-none"></div>
              
              <h3 className="text-3xl font-extrabold text-white mb-6 flex items-center gap-3 relative z-10">
                <ShieldCheck className="text-brand-gold w-10 h-10" /> 
                Life Insurance
              </h3>
              <p className="text-white/90 mb-8 text-lg relative z-10">Secure the financial future of your loved ones. We offer flexible life plans that double as solid investments.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-4 relative z-10">
                {lifeServices.map((service, idx) => (
                  <Link to={`/services/life-insurance`} key={idx} className="flex items-center justify-between px-4 py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl group/btn transition-all duration-300 shadow-sm">
                    <span className="font-medium text-white/90 group-hover/btn:text-white transition-colors">{service}</span>
                    <ArrowRight size={16} className="text-brand-gold opacity-50 group-hover/btn:opacity-100 group-hover/btn:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
              
              <div className="mt-10 relative z-10">
                 <Link to="/services/life-insurance" className="inline-block bg-white text-brand-purple font-bold px-8 py-4 rounded-xl hover:bg-slate-100 transition-colors shadow-lg transform hover:-translate-y-1">
                   Explore Life Plans
                 </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 drop-shadow-md">Ready To Get Started?</h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10 font-light">Get a transparent quote in minutes. No hidden fees, no complicated jargon. Just pure protection.</p>
          <Link to="/get-quote" className="inline-block bg-white text-brand-blue font-bold text-xl px-12 py-5 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.2)] hover:scale-105 transition-transform duration-300 border-2 border-transparent hover:border-brand-teal">
            Request Free Quote Now
          </Link>
        </div>
      </section>

      </div>
    </PageTransition>
  );
}
