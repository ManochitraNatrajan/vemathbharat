/* eslint-disable no-unused-vars */
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, Handshake, HeartHandshake, CheckCircle } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import BackButton from '../components/BackButton';

export default function AboutUs() {
  const stats = [
    { number: "25+", label: "Years Experience", icon: <ShieldCheck size={30} /> },
    { number: "5000+", label: "Happy Clients", icon: <Users size={30} /> },
    { number: "100+", label: "Insurance Partners", icon: <Handshake size={30} /> },
    { number: "24/7", label: "Customer Support", icon: <HeartHandshake size={30} /> }
  ];

  return (
    <PageTransition>
      <div className="w-full bg-slate-50 min-h-screen pb-20 overflow-hidden">
        <Helmet>
          <title>About Us | Vemath Bharat</title>
          <meta name="description" content="Learn about Vemath Bharat Insurance Marketing Pvt Ltd, our mission, vision, and why thousands of clients trust us." />
        </Helmet>

        {/* Header */}
        <div className="bg-slate-900 pt-32 pb-32 text-center px-4 relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-sm pb-2">About Vemath Bharat</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light">
              Securing dreams and protecting futures with transparency, trust, and unmatched expertise.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 -mt-16 relative z-20">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 inline-block mb-6 shadow-sm border border-slate-100">
            <BackButton className="!mb-0" />
          </div>
          
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-16 border border-slate-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-blue mb-6">Our Company Story</h2>
                <p className="text-slate-600 mb-4 leading-relaxed text-lg">
                  Vemath Bharat Insurance Marketing Pvt Ltd was built on a simple foundation: trust. For over 25 years, we have been a strategic partner to individuals, families, and businesses across India.
                </p>
                <p className="text-slate-600 leading-relaxed text-lg">
                  We go beyond just selling policies. We offer peace of mind. By collaborating with 100+ insurance partners, we ensure that every solution is cost-effective, comprehensive, and tailored to your specific needs.
                </p>
              </div>
              <div className="bg-gradient-to-br from-slate-50 to-brand-blue/5 rounded-2xl p-8 border border-slate-100">
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Mission & Vision</h3>
                <div className="mb-6">
                  <h4 className="font-semibold text-lg text-slate-800 flex items-center gap-2 mb-2">
                    <span className="text-brand-orange">●</span> Our Mission
                  </h4>
                  <p className="text-slate-600">To simplify insurance, making high-quality protection accessible, understandable, and affordable for everyone.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-slate-800 flex items-center gap-2 mb-2">
                    <span className="text-brand-pink">●</span> Our Vision
                  </h4>
                  <p className="text-slate-600">To be the most trusted insurance marketing firm globally, known for unwavering compliance, ethical practices, and customer satisfaction.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gradient-to-br from-brand-blue to-indigo-900 text-white rounded-2xl p-6 md:p-8 text-center shadow-lg border border-white/10 group"
              >
                <div className="text-brand-gold flex justify-center mb-4 group-hover:scale-110 transition-transform">{stat.icon}</div>
                <div className="text-4xl font-extrabold mb-2">{stat.number}</div>
                <div className="text-slate-300 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Why Clients Trust Us */}
          <div className="text-center mb-10 max-w-3xl mx-auto">
            <h2 className="text-3xl font-extrabold text-slate-800 mb-6">Why Clients Trust Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              {[
                "Highly Personalized Advisory Services",
                "100% Transparent Claim Process",
                "Ethical business methodologies",
                "Zero hidden fees or surprise charges",
                "Deep industry knowledge & accreditations",
                "Swift policy issuance & digital records"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-white hover:bg-slate-50 transition-colors p-4 rounded-xl border border-slate-100 shadow-sm">
                  <CheckCircle className="text-brand-teal shrink-0" />
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
