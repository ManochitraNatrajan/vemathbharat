import { Helmet } from 'react-helmet-async';
import {  Link  } from 'react-router-dom';
import PageTransition from '../../components/PageTransition';
import BackButton from '../../components/BackButton';

export default function GenericInsurance({ title, desc }) {
  return (
    <PageTransition>
      <div className="w-full bg-slate-50 min-h-screen pb-20 overflow-hidden">
      <Helmet>
        <title>{title} | Vemath Bharat</title>
      </Helmet>
      <div className="bg-slate-900 pt-32 pb-32 text-center px-4 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-sm pb-2">{title}</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">{desc}</p>
        </div>
      </div>
      <div className="container mx-auto px-4 md:px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-soft p-8 md:p-12 border border-slate-100 text-center">
          <h2 className="text-2xl font-bold text-brand-blue mb-6">Explore {title}</h2>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Our {title.toLowerCase()} policies are crafted to provide comprehensive coverage specifically tailored for your peace of mind. Let us help you find the best value for your needs.
          </p>
          <Link to="/get-quote" className="bg-brand-teal text-brand-blue-dark font-bold px-8 py-3 rounded-full hover:bg-white transition-colors shadow-lg">
            Request a Free Quote
          </Link>
        </div>
      </div>
      </div>
    </PageTransition>
  );
}
