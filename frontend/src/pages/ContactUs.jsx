import { Helmet } from 'react-helmet-async';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import BackButton from '../components/BackButton';

export default function ContactUs() {
  return (
    <PageTransition>
      <div className="w-full bg-slate-50 min-h-screen pb-20 overflow-hidden">
        <Helmet>
          <title>Contact Us | Vemath Bharat</title>
        </Helmet>

        <div className="bg-slate-900 pt-32 pb-32 text-center px-4 relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-sm pb-2">Contact Us</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light">
              We are always ready to assist you. Reach out via email, phone, or drop by our office.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 -mt-16 relative z-20">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 inline-block mb-6 shadow-sm border border-slate-100">
            <BackButton className="!mb-0" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            
            <div className="bg-white rounded-2xl shadow-soft p-8 text-center border border-slate-100 hover:-translate-y-2 transition-transform duration-300 group">
              <div className="w-16 h-16 bg-slate-50 text-brand-teal group-hover:bg-brand-blue/5 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors border border-slate-100">
                <Phone size={30} className="group-hover:text-brand-blue transition-colors" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-800 mb-2 group-hover:text-brand-blue transition-colors">Call Us</h3>
              <p className="text-slate-600 mb-4">Our experts are available 24/7</p>
              <a href="tel:+916381681556" className="text-lg font-bold text-brand-teal hover:text-brand-purple transition-colors">+91 63816 81556</a>
            </div>

            <div className="bg-white rounded-2xl shadow-soft p-8 text-center border border-slate-100 ring-2 ring-brand-purple/20 hover:-translate-y-2 transition-transform duration-300 group">
              <div className="w-16 h-16 bg-slate-50 text-brand-purple group-hover:bg-brand-pink/5 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors border border-slate-100">
                <Mail size={30} className="group-hover:text-brand-pink transition-colors" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-800 mb-2 group-hover:text-brand-pink transition-colors">Email Us</h3>
              <p className="text-slate-600 mb-4">Get support or ask a query</p>
              <a href="mailto:connect@vemathbharathinsurance.com" className="text-base font-bold text-brand-purple hover:text-brand-pink transition-colors">connect@vemathbharathinsurance.com</a>
            </div>

            <div className="bg-white rounded-2xl shadow-soft p-8 text-center border border-slate-100 hover:-translate-y-2 transition-transform duration-300 group">
              <div className="w-16 h-16 bg-slate-50 text-brand-orange group-hover:bg-brand-gold/5 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors border border-slate-100">
                <Clock size={30} className="group-hover:text-brand-gold transition-colors" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-800 mb-2 group-hover:text-brand-orange transition-colors">Working Hours</h3>
              <p className="text-slate-600 mb-4">Office timings</p>
              <p className="text-base font-bold text-brand-orange">Mon - Sat: 9:00 AM - 6:00 PM</p>
            </div>

          </div>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 flex flex-col md:flex-row">
            <div className="w-full md:w-1/3 bg-gradient-to-br from-brand-blue to-indigo-900 text-white p-10 flex flex-col justify-center relative">
               <div className="absolute top-0 right-0 w-40 h-40 bg-brand-teal/20 rounded-full blur-2xl pointer-events-none"></div>
               <h3 className="text-3xl font-extrabold mb-6 relative z-10">Visit Our Office</h3>
               <p className="text-white/90 mb-10 leading-relaxed font-light relative z-10">
                 Drop by for a coffee and discuss your corporate or individual insurance requirements in person.
               </p>
               <div className="flex items-start gap-4 mb-6 relative z-10">
                 <MapPin className="text-brand-gold shrink-0 mt-1" size={24} />
                 <div>
                    <h4 className="font-bold text-lg mb-1">Office Address</h4>
                    <p className="text-white/80">Rathnam Complex, 54/19,<br/>Dharmapuri Main road, Omalur bus Stand,<br/>Omalur, Salem, Tamilnadu 636455</p>
                 </div>
               </div>
            </div>
            <div className="w-full md:w-2/3 h-96">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d241317.11609823277!2d72.74109995!3d19.0821978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1655386241249!5m2!1sen!2sin" 
                width="100%" height="100%" style={{border:0}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Google Map"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
