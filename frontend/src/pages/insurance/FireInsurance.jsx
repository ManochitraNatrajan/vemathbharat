import { Helmet } from 'react-helmet-async';
import {  Link  } from 'react-router-dom';
import PageTransition from '../../components/PageTransition';
import BackButton from '../../components/BackButton';
import { Flame, CloudRainWind, Bomb, Factory, CheckCircle2 } from 'lucide-react';

export default function FireInsurance() {
  return (
    <PageTransition>
      <div className="w-full bg-slate-50 min-h-screen pb-20 overflow-hidden">
      <Helmet>
        <title>Fire & Special Perils Insurance | Vemath Bharat</title>
      </Helmet>

      <div className="bg-brand-blue pt-32 pb-24 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-sm pb-2">Fire & Special Perils</h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
          Comprehensive safeguard against unforeseen catastrophes.
        </p>
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-soft p-8 md:p-12 border border-slate-100 relative">
          <BackButton className="-mt-2 mb-8" />
          
          <h2 className="text-2xl font-bold text-brand-blue mb-6">Covered Perils</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
             <div className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm">
                <Flame className="text-red-500 mb-3 w-12 h-12" />
                <h4 className="font-bold text-slate-800">Fire</h4>
                <p className="text-sm text-slate-600 mt-2">Accidental fire damage excluding self-combustion.</p>
             </div>
             <div className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm">
                <Bomb className="text-orange-500 mb-3 w-12 h-12" />
                <h4 className="font-bold text-slate-800">Explosion</h4>
                <p className="text-sm text-slate-600 mt-2">Implosions and explosions rendering structural damage.</p>
             </div>
             <div className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm">
                <CloudRainWind className="text-blue-500 mb-3 w-12 h-12" />
                <h4 className="font-bold text-slate-800">Natural Disasters</h4>
                <p className="text-sm text-slate-600 mt-2">Earthquakes, Storms, Cyclones, and Lightning strikes.</p>
             </div>
             <div className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm">
                <CloudRainWind className="text-indigo-500 mb-3 w-12 h-12 opacity-80" />
                <h4 className="font-bold text-slate-800">Floods</h4>
                <p className="text-sm text-slate-600 mt-2">Inundation due to overflowing water bodies.</p>
             </div>
          </div>

          <hr className="my-10 border-slate-200" />

          <h2 className="text-2xl font-bold text-brand-blue mb-6">Property Add-on Coverage</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Standard fire policy goes beyond just real estate. It ensures operational capability recovery by encompassing structural content.
          </p>
          
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3">
              <Factory className="text-brand-teal shrink-0" />
              <span className="font-medium text-lg text-slate-700">Property & Buildings</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-brand-teal shrink-0" />
              <span className="font-medium text-lg text-slate-700">Machinery & Heavy Equipment</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-brand-teal shrink-0" />
              <span className="font-medium text-lg text-slate-700">Inventory & Stock</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-brand-teal shrink-0" />
              <span className="font-medium text-lg text-slate-700">Fixtures, Fittings & Internal Decors</span>
            </div>
          </div>

          <div className="text-center mt-12 bg-slate-900 rounded-2xl p-8 flex flex-col items-center">
            <h3 className="text-2xl font-bold text-white mb-4">Shield your enterprise</h3>
            <Link to="/get-quote" className="bg-brand-teal text-brand-blue-dark font-bold px-8 py-3 rounded-full hover:bg-white transition-colors">
              Request a Custom Quote
            </Link>
          </div>

        </div>
      </div>
      </div>
    </PageTransition>
  );
}
