import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function BackButton({ className = "" }) {
  const navigate = useNavigate();

  return (
    <button 
      onClick={() => navigate(-1)} 
      className={`inline-flex items-center gap-2 text-brand-blue hover:text-brand-teal font-medium mb-6 group transition-colors ${className}`}
    >
      <div className="bg-slate-100 group-hover:bg-brand-teal/10 p-2 rounded-full transition-colors">
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
      </div>
      Go Back
    </button>
  );
}
