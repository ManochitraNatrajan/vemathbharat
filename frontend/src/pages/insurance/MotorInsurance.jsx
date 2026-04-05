import { Helmet } from 'react-helmet-async';
import {  Link  } from 'react-router-dom';
import PageTransition from '../../components/PageTransition';
import BackButton from '../../components/BackButton';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function MotorInsurance() {
  return (
    <PageTransition>
      <div className="w-full bg-slate-50 min-h-screen pb-20 overflow-hidden">
      <Helmet>
        <title>Motor Insurance | Vemath Bharat</title>
      </Helmet>

      <div className="bg-brand-blue pt-32 pb-24 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-sm pb-2">Motor Insurance</h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
          Comprehensive protection for your vehicles on the road.
        </p>
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-soft p-8 md:p-12 border border-slate-100 relative">
          <BackButton className="-mt-2 mb-8" />
          
          <h2 className="text-2xl font-bold text-brand-blue mb-6">Overview & Coverage Options</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                <ShieldCheck className="text-brand-teal" /> Third Party Insurance
              </h3>
              <p className="text-slate-600 mb-4">Mandatory by law. Covers legal liabilities arising due to accident causing damage to third-party property, injury, or death.</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2"><CheckCircle2 size={16} className="text-brand-teal mt-0.5" /> Covers third party injury & death</li>
                <li className="flex gap-2"><CheckCircle2 size={16} className="text-brand-teal mt-0.5" /> Covers third party property damage</li>
              </ul>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 ring-2 ring-brand-teal/20">
               <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                <ShieldCheck className="text-brand-teal" /> Comprehensive Insurance
              </h3>
              <p className="text-slate-600 mb-4">Offers wide coverage. It includes third-party liability and also covers damages to your own vehicle.</p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2"><CheckCircle2 size={16} className="text-brand-teal mt-0.5" /> Theft and Man-made disasters</li>
                <li className="flex gap-2"><CheckCircle2 size={16} className="text-brand-teal mt-0.5" /> Natural Disasters (Floods, Earthquakes)</li>
                <li className="flex gap-2"><CheckCircle2 size={16} className="text-brand-teal mt-0.5" /> Optional add-ons (Zero Dept, Engine Protect)</li>
              </ul>
            </div>
          </div>

          <hr className="my-10 border-slate-200" />

          <h2 className="text-2xl font-bold text-brand-blue mb-6">What is IDV?</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            <strong>Insured Declared Value (IDV)</strong> is the maximum amount the insurer processes in case of theft or total loss of the vehicle. It essentially represents the current market value of your vehicle. A higher IDV means better compensation in case of total loss, but it results in a higher premium.
          </p>

          <h2 className="text-2xl font-bold text-brand-blue mb-6">Vehicle Classification</h2>
          <div className="overflow-x-auto mb-10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-brand-blue text-white">
                  <th className="p-4 border-b rounded-tl-xl">Zone Classification</th>
                  <th className="p-4 border-b">Regions Included</th>
                  <th className="p-4 border-b rounded-tr-xl">Premium Impact</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-slate-50 border-b border-white">
                  <td className="p-4 font-semibold text-brand-blue">Zone A</td>
                  <td className="p-4 text-slate-600">Ahmedabad, Bangalore, Chennai, Hyderabad, Kolkata, Mumbai, New Delhi, and Pune</td>
                  <td className="p-4 text-slate-600">Generally higher premiums due to traffic density and higher claim probabilities.</td>
                </tr>
                <tr className="bg-slate-100">
                  <td className="p-4 font-semibold text-brand-blue rounded-bl-xl">Zone B</td>
                  <td className="p-4 text-slate-600">All other regions across India not included in Zone A</td>
                  <td className="p-4 text-slate-600 rounded-br-xl">Standard competitive premiums.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-brand-blue mb-6">Eligibility & Claim Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div>
              <h3 className="font-semibold text-lg mb-3">Eligibility Criteria</h3>
              <ul className="space-y-2 text-slate-600">
                <li className="flex gap-2"><span className="text-brand-teal font-bold">•</span> Valid driver's license</li>
                <li className="flex gap-2"><span className="text-brand-teal font-bold">•</span> Registration Certificate (RC) of the vehicle</li>
                <li className="flex gap-2"><span className="text-brand-teal font-bold">•</span> Previous insurance policy (if applicable)</li>
                <li className="flex gap-2"><span className="text-brand-teal font-bold">•</span> Pollution Under Control (PUC) certificate</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-3">Claim Process</h3>
              <ul className="space-y-2 text-slate-600">
                <li className="flex gap-2"><span className="text-brand-teal font-bold">1.</span> Intimate us immediately after the incident</li>
                <li className="flex gap-2"><span className="text-brand-teal font-bold">2.</span> Move vehicle to network garage (if possible)</li>
                <li className="flex gap-2"><span className="text-brand-teal font-bold">3.</span> Surveyor inspection and document submission</li>
                <li className="flex gap-2"><span className="text-brand-teal font-bold">4.</span> Cashless repair or reimbursement processing</li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-12 bg-slate-900 rounded-2xl p-8 flex flex-col items-center">
            <h3 className="text-2xl font-bold text-white mb-4">Secure your vehicle today</h3>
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
