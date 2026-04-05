import { Helmet } from 'react-helmet-async';
import {  Link  } from 'react-router-dom';
import PageTransition from '../../components/PageTransition';
import BackButton from '../../components/BackButton';
import { ShieldPlus, CheckSquare, HeartPulse, Stethoscope, Clock } from 'lucide-react';

export default function HealthInsurance() {
  return (
    <PageTransition>
      <div className="w-full bg-slate-50 min-h-screen pb-20 overflow-hidden">
      <Helmet>
        <title>Health Insurance | Vemath Bharat</title>
      </Helmet>

      <div className="bg-brand-blue pt-32 pb-24 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-sm pb-2">Health Insurance</h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
          Comprehensive healthcare coverage for you and your family.
        </p>
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-soft p-8 md:p-12 border border-slate-100 relative">
          <BackButton className="-mt-2 mb-8" />
          
          <h2 className="text-2xl font-bold text-brand-blue mb-6">Plan Types</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
              <ShieldPlus className="text-brand-blue mb-4 w-10 h-10" />
              <h3 className="text-xl font-bold text-slate-800 mb-2">Individual Plan</h3>
              <p className="text-slate-600">Tailored to cover the health expenses of a single individual. The sum insured covers only that specified person.</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
              <HeartPulse className="text-brand-blue mb-4 w-10 h-10" />
              <h3 className="text-xl font-bold text-slate-800 mb-2">Family Floater</h3>
              <p className="text-slate-600">A single policy that covers the entire family under one umbrella sum insured, offering flexibility and cost-effectiveness.</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
              <Stethoscope className="text-brand-blue mb-4 w-10 h-10" />
              <h3 className="text-xl font-bold text-slate-800 mb-2">Accident Cover</h3>
              <p className="text-slate-600">Dedicated protection against accidental death and disability, covering medical expenses resulting precisely from accidents.</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-brand-blue mb-6">Key Medical Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div>
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-brand-blue/10 p-3 rounded-xl mt-1">
                  <CheckSquare className="text-brand-blue" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-800">Cashless Hospitalization</h4>
                  <p className="text-slate-600">Get admitted in any of our 5000+ network hospitals, and we settle the bill directly with the hospital.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-brand-blue/10 p-3 rounded-xl mt-1">
                  <Clock className="text-brand-blue" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-800">Pre & Post Hospitalization</h4>
                  <p className="text-slate-600">Coverage of medical expenses incurred generally 30 days before and 60 days after hospitalization.</p>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h4 className="text-lg font-bold text-brand-blue mb-3">Understanding Waiting Periods</h4>
              <p className="text-slate-600 mb-4">Most policies have standardized waiting periods where specific claims won't be honored:</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2"><span className="text-brand-teal font-bold">•</span> <strong>Initial 30 Days:</strong> Standard waiting for illnesses (Except accidents)</li>
                <li className="flex gap-2"><span className="text-brand-teal font-bold">•</span> <strong>Specific Ailments:</strong> 1 - 2 years for conditions like Cataract, Hernia</li>
                <li className="flex gap-2"><span className="text-brand-teal font-bold">•</span> <strong>Pre-existing Diseases:</strong> Normally 2 - 4 years waiting limit</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-brand-blue mb-6 mt-10">Frequently Asked Questions</h2>
          <div className="space-y-4 mb-10">
            {[
              { q: "Is maternity covered under standard plans?", a: "Most basic plans do not cover maternity. However, specific add-ons or comprehensive policies offer maternity benefits with specific waiting periods." },
              { q: "What is a co-payment?", a: "It is a clause where the policyholder agrees to pay a predefined percentage of the medical bill out of their pocket." },
              { q: "Are day-care procedures covered?", a: "Yes, modern health insurance covers a wide array of day-care treatments that don't require 24-hour hospitalization due to technological advancements." }
            ].map((faq, index) => (
              <div key={index} className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                <h4 className="font-bold text-slate-800 mb-2">Q. {faq.q}</h4>
                <p className="text-slate-600">A: {faq.a}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 bg-slate-900 rounded-2xl p-8 flex flex-col items-center">
            <h3 className="text-2xl font-bold text-white mb-4">Get the best Health Plan</h3>
            <Link to="/get-quote" className="bg-brand-teal text-brand-blue-dark font-bold px-8 py-3 rounded-full hover:bg-white transition-colors">
              Request a Quote
            </Link>
          </div>

        </div>
      </div>
      </div>
    </PageTransition>
  );
}
