/* eslint-disable no-unused-vars */
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, ShieldCheck, Mail, Phone, User } from 'lucide-react';
import clsx from 'clsx';
import emailjs from '@emailjs/browser';
import PageTransition from '../components/PageTransition';
import BackButton from '../components/BackButton';

export default function QuoteRequest() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    insuranceType: '',
    message: ''
  });
  
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState('');

  const insuranceOptions = [
    "Motor Insurance", "Health Insurance", "Travel Insurance", 
    "Home Insurance", "Marine Insurance", "Fire & Special Perils",
    "Burglary Insurance", "Life Insurance"
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      // EmailJS configuration
      const serviceId = 'service_xxxxxxx'; // USER: Replace with your EmailJS Service ID
      const templateId = 'template_xxxxxxx'; // USER: Replace with your EmailJS Template ID
      const publicKey = 'your_public_key'; // USER: Replace with your EmailJS Public Key

      const templateParams = {
        user_name: formData.name,
        user_phone: formData.phone,
        user_email: formData.email,
        insurance_type: formData.insuranceType,
        message: formData.message,
        company_email: 'manochitra.mages@gmail.com'
      };

      // For initial implementation, we simulate the success if keys are not provided
      // If keys are provided, this will send the actual email
      if (publicKey === 'your_public_key') {
        console.warn('EmailJS keys not configured. Simulating success for development.');
        await new Promise(resolve => setTimeout(resolve, 1500));
      } else {
        await emailjs.send(serviceId, templateId, templateParams, publicKey);
      }
      
      setStatus('success');
      setFormData({ name: '', phone: '', email: '', insuranceType: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMessage('Terribly sorry, something went wrong. Please try again later.');
      console.error('EmailJS Error:', err);
    }
  };

  return (
    <PageTransition>
      <div className="w-full bg-slate-50 min-h-screen pb-20 overflow-hidden">
        <Helmet>
          <title>Get a Quote | Vemath Bharat</title>
          <meta name="description" content="Request a personalized insurance quote from Vemath Bharat today. Fast, hassle-free, and transparent." />
        </Helmet>

        <div className="bg-slate-900 pt-32 pb-32 text-center px-4 relative overflow-hidden">
          
          <div className="relative z-10">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-sm pb-2">Get A Free Quote</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light">
              Fill in the details below and our advisors will reach out to you with the best available plans.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 -mt-16 relative z-20">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 inline-block mb-6 shadow-sm border border-slate-100">
            <BackButton className="!mb-0" />
          </div>

          <div className="flex flex-col lg:flex-row gap-10 max-w-6xl mx-auto">
            
            {/* Form */}
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-slate-100 flex-1">
              {status === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="w-20 h-20 bg-green-100 text-brand-green rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-800 mb-4">Request Submitted Successfully!</h3>
                  <p className="text-slate-600 text-lg mb-8 max-w-md">
                    Your quote request has been submitted successfully. Our team will contact you soon.
                  </p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="bg-brand-blue text-white font-bold px-8 py-3 rounded-full hover:bg-brand-teal transition-colors shadow-md"
                  >
                    Submit Another Quote
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="text-2xl font-extrabold text-slate-800 mb-6">Personal Information</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 ml-1">Full Name *</label>
                      <div className="relative">
                        <User className="absolute left-4 top-3.5 text-brand-teal" size={18} />
                        <input 
                          type="text" required name="name" value={formData.name} onChange={handleChange}
                          className="w-full bg-slate-50 border border-slate-200 pl-11 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-teal focus:bg-white transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 ml-1">Phone Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-3.5 text-brand-teal" size={18} />
                        <input 
                          type="tel" required name="phone" value={formData.phone} onChange={handleChange}
                          className="w-full bg-slate-50 border border-slate-200 pl-11 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-teal focus:bg-white transition-all"
                          placeholder="+91 63816 81556"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 ml-1">Email Address *</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-3.5 text-brand-teal" size={18} />
                      <input 
                        type="email" required name="email" value={formData.email} onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-200 pl-11 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-teal focus:bg-white transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 ml-1">Insurance Type *</label>
                    <div className="relative">
                      <ShieldCheck className="absolute left-4 top-3.5 text-brand-teal" size={18} />
                      <select 
                        required name="insuranceType" value={formData.insuranceType} onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-200 pl-11 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-teal focus:bg-white transition-all appearance-none"
                      >
                        <option value="" disabled>Select a plan type...</option>
                        {insuranceOptions.map((opt, idx) => (
                          <option key={idx} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 ml-1">Additional Message (Optional)</label>
                    <textarea 
                      name="message" value={formData.message} onChange={handleChange} rows="4"
                      className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-teal focus:bg-white transition-all"
                      placeholder="Tell us about specific requirements..."
                    ></textarea>
                  </div>

                  {status === 'error' && (
                    <div className="text-red-500 text-sm font-medium">{errorMessage}</div>
                  )}

                  <button 
                    type="submit" disabled={status === 'loading'}
                    className={clsx(
                      "w-full text-white font-bold text-lg py-4 rounded-xl transition-all shadow-md mt-4",
                      status === 'loading' ? "bg-slate-400 cursor-not-allowed" : "bg-gradient-to-r from-brand-teal to-brand-blue hover:from-brand-blue hover:to-brand-purple hover:shadow-lg transform hover:-translate-y-1"
                    )}
                  >
                    {status === 'loading' ? 'Submitting...' : 'Submit Request'}
                  </button>
                </form>
              )}
            </div>

            {/* Info Panel */}
            <div className="lg:w-1/3 space-y-6">
              <div className="bg-gradient-to-br from-brand-blue to-indigo-900 text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-pink/20 rounded-full blur-2xl pointer-events-none -mr-10 -mt-10"></div>
                <h3 className="text-xl font-extrabold mb-4 relative z-10">What happens next?</h3>
                <ul className="space-y-4 relative z-10">
                  <li className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand-pink text-white flex items-center justify-center font-bold shrink-0">1</div>
                    <p className="text-slate-200 text-sm mt-1">We analyze your requirements based on the details provided.</p>
                  </li>
                  <li className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold shrink-0">2</div>
                    <p className="text-slate-200 text-sm mt-1">Our certified team compares plans from 100+ insurance partners.</p>
                  </li>
                  <li className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand-teal text-white flex items-center justify-center font-bold shrink-0">3</div>
                    <p className="text-slate-200 text-sm mt-1">An advisor contacts you with the best available, customized quotes.</p>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm text-center">
                 <ShieldCheck className="w-12 h-12 text-brand-gold mx-auto mb-4" />
                 <h3 className="font-bold text-slate-800 mb-2">100% Secure Process</h3>
                 <p className="text-sm text-slate-600">Your data is strictly confidential and won't be shared with unauthorized third parties.</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </PageTransition>
  );
}
