import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Car, HeartPulse, Home, Plane, Ship, ShieldAlert, Flame, Briefcase } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import BackButton from '../components/BackButton';

export default function Services() {
  const generalServices = [
    { title: "Motor Insurance", icon: <Car />, path: "/services/motor-insurance", desc: "Third-party and comprehensive covers for two-wheelers, cars, and commercial vehicles." },
    { title: "Health Insurance", icon: <HeartPulse />, path: "/services/health-insurance", desc: "Individual, family floater, and critical illness plans with cashless hospitalization." },
    { title: "Travel Insurance", icon: <Plane />, path: "/services/travel-insurance", desc: "Domestic and international travel covers including trip cancellations and medical emergencies." },
    { title: "Home Insurance", icon: <Home />, path: "/services/home-insurance", desc: "Protect your property and its contents against theft, natural disasters, and damages." },
    { title: "Marine Insurance", icon: <Ship />, path: "/services/marine-insurance", desc: "Coverage for cargo, hull, and freight during land, sea, and air transit." },
    { title: "Burglary Insurance", icon: <ShieldAlert />, path: "/services/burglary-insurance", desc: "Financial protection against loss or damage of property due to theft and burglary." },
    { title: "Fire & Special Perils", icon: <Flame />, path: "/services/fire-insurance", desc: "Covers damages to property, machinery, and stock due to fire and natural catastrophes." }
  ];

  const lifeServices = [
    { title: "Life Insurance Solutions", icon: <Briefcase />, path: "/services/life-insurance", desc: "Term life, whole life, child plans, ULIPs and group life insurance tailored to secure your family's future." }
  ];

  const ServiceCard = ({ title, icon, path, desc }) => (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-soft hover:shadow-xl hover:-translate-y-2 transition-all group">
      <div className="w-14 h-14 bg-slate-50 group-hover:bg-brand-blue/5 text-brand-teal rounded-xl flex items-center justify-center mb-5 transition-colors border border-slate-100">
        <div className="scale-150 group-hover:text-brand-blue transition-colors">{icon}</div>
      </div>
      <h3 className="text-xl font-extrabold text-slate-800 mb-3 group-hover:text-brand-blue transition-colors">{title}</h3>
      <p className="text-slate-600 mb-6">{desc}</p>
      <Link to={path} className="text-brand-teal font-bold hover:text-brand-purple transition-colors flex items-center gap-2 group/link">
        Explore Details <span className="group-hover/link:translate-x-1 transition-transform">→</span>
      </Link>
    </div>
  );

  return (
    <PageTransition>
      <div className="w-full bg-slate-50 min-h-screen pb-20">
        <Helmet>
          <title>Our Services | Vemath Bharat</title>
          <meta name="description" content="Explore our wide range of insurance services including general and life insurance." />
        </Helmet>

        <div className="bg-slate-900 pt-32 pb-32 text-center px-4 relative overflow-hidden">
          
          <div className="relative z-10">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-sm pb-2">Our Services</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light">
              Comprehensive protection for everything that matters to you.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 -mt-16 relative z-20">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 inline-block mb-6 shadow-sm border border-slate-100">
            <BackButton className="!mb-0" />
          </div>
          
          <h2 className="text-3xl font-extrabold text-slate-800 mb-8 ml-2 flex items-center gap-3">
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-blue">General Insurance</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
            {generalServices.map((svc, idx) => (
              <ServiceCard key={idx} {...svc} />
            ))}
          </div>

          <h2 className="text-3xl font-extrabold text-slate-800 mb-8 ml-2 flex items-center gap-3 mt-10">
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-pink to-brand-purple">Life Insurance</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {lifeServices.map((svc, idx) => (
              <ServiceCard key={idx} {...svc} />
            ))}
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
