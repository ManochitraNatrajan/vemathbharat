import { Helmet } from 'react-helmet-async';
import {  Link  } from 'react-router-dom';
import PageTransition from '../../components/PageTransition';
import BackButton from '../../components/BackButton';
import { Ship, Anchor, Briefcase, TrendingUp } from 'lucide-react';

export default function MarineInsurance() {
  return (
    <PageTransition>
      <div className="w-full bg-slate-50 min-h-screen pb-20 overflow-hidden">
      <Helmet>
        <title>Marine Insurance | Vemath Bharat</title>
      </Helmet>

      <div className="bg-brand-blue pt-32 pb-24 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-sm pb-2">Marine Insurance</h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
          Securing your cargo, ships, and terminals from the perils of transit.
        </p>
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-soft p-8 md:p-12 border border-slate-100 relative">
          <BackButton className="-mt-2 mb-8" />
          
          <h2 className="text-2xl font-bold text-brand-blue mb-6">Core Coverage Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
              <Ship className="text-brand-blue mb-4 w-10 h-10" />
              <h3 className="text-xl font-bold text-slate-800 mb-2">Marine Cargo Insurance</h3>
              <p className="text-slate-600">Covers damage or loss to the cargo in transit via sea, land, or air. Designed specifically to protect cargo owners and buyers.</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
              <Anchor className="text-brand-blue mb-4 w-10 h-10" />
              <h3 className="text-xl font-bold text-slate-800 mb-2">Hull & Machinery Insurance</h3>
              <p className="text-slate-600">Tailored for ship owners. Covers physical damage to the ship or vessel, including its machinery and equipment against maritime perils.</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-brand-blue mb-6">Coverage During Transport</h2>
          <div className="bg-slate-50 rounded-2xl p-8 mb-10 border border-slate-200">
            <p className="text-slate-700 leading-relaxed max-w-3xl mb-6">
              Modern global trade requires flawless logistics. Our transit coverage ensures your goods are protected from dispatch (warehouse) to final destination, encompassing:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <span className="font-bold text-lg text-brand-blue block mb-1">Sea Transit</span>
                <span className="text-sm text-slate-500">Piracy, sinking, stranding</span>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <span className="font-bold text-lg text-brand-blue block mb-1">Air Transit</span>
                <span className="text-sm text-slate-500">Accidents, cargo loss</span>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <span className="font-bold text-lg text-brand-blue block mb-1">Land Transit</span>
                <span className="text-sm text-slate-500">Theft, fire, collisions</span>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-brand-blue mb-6 mt-10">Benefits for Import/Export Businesses</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            <div className="flex items-start gap-4">
              <Briefcase className="text-brand-teal shrink-0" />
              <div>
                <h4 className="font-bold text-slate-800">Business Continuity</h4>
                <p className="text-sm text-slate-600">Quick claim settlements prevent severe cash flow interruptions following cargo loss.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <TrendingUp className="text-brand-teal shrink-0" />
              <div>
                <h4 className="font-bold text-slate-800">Trade Facilitation</h4>
                <p className="text-sm text-slate-600">Banks and financial institutions often mandate marine insurance for L/C (Letter of Credit) transactions.</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12 bg-slate-900 rounded-2xl p-8 flex flex-col items-center">
            <h3 className="text-2xl font-bold text-white mb-4">Protect Your Supply Chain</h3>
            <Link to="/get-quote" className="bg-brand-teal text-brand-blue-dark font-bold px-8 py-3 rounded-full hover:bg-white transition-colors">
              Request a Marine Quote
            </Link>
          </div>

        </div>
      </div>
      </div>
    </PageTransition>
  );
}
