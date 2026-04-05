import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { List, Calendar, User, Phone, Mail, FileText, CheckCircle2 } from 'lucide-react';

export default function AdminDashboard() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuotes();
  }, []);

  const fetchQuotes = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/quotes');
      if (response.ok) {
        const data = await response.json();
        setQuotes(data);
      }
    } catch (err) {
      console.error('Error fetching quotes:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      <Helmet>
        <title>Admin Dashboard | Vemath Bharat</title>
      </Helmet>

      <div className="bg-primary-dark pt-32 pb-24 px-6 md:px-10">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <List className="text-accent" /> Quote Requests Dashboard
        </h1>
        <p className="text-slate-400">View and manage all incoming insurance quote inquiries.</p>
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 border border-slate-100">
          
          {loading ? (
             <div className="text-center py-20 text-slate-500 font-medium animate-pulse">Loading requests...</div>
          ) : quotes.length === 0 ? (
             <div className="text-center py-20 text-slate-500 flex flex-col items-center">
               <FileText size={48} className="text-slate-300 mb-4" />
               <p className="text-xl font-medium">No quote requests found.</p>
             </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-max">
                <thead>
                  <tr className="bg-slate-100 text-slate-700">
                    <th className="p-4 rounded-tl-xl font-semibold">Date</th>
                    <th className="p-4 font-semibold">Client Details</th>
                    <th className="p-4 font-semibold">Insurance Type</th>
                    <th className="p-4 font-semibold">Message</th>
                    <th className="p-4 rounded-tr-xl font-semibold text-center">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {quotes.map((quote) => (
                    <tr key={quote._id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="p-4 align-top text-slate-600">
                         <div className="flex items-center gap-2 mb-1">
                           <Calendar size={14} className="text-slate-400" />
                           <span>{new Date(quote.createdAt).toLocaleDateString()}</span>
                         </div>
                         <div className="text-xs text-slate-500 ml-5">{new Date(quote.createdAt).toLocaleTimeString()}</div>
                      </td>
                      <td className="p-4 align-top">
                        <div className="flex items-center gap-2 font-bold text-primary mb-1">
                           <User size={16} className="text-accent" /> {quote.name}
                        </div>
                        <div className="text-slate-600 text-sm flex items-center gap-2 mb-1">
                           <Phone size={14} /> {quote.phone}
                        </div>
                        <div className="text-slate-600 text-sm flex items-center gap-2">
                           <Mail size={14} /> {quote.email}
                        </div>
                      </td>
                      <td className="p-4 align-top">
                        <span className="bg-blue-50 text-primary px-3 py-1 rounded-full text-sm font-semibold border border-blue-100">
                          {quote.insuranceType}
                        </span>
                      </td>
                      <td className="p-4 align-top">
                        <p className="text-sm text-slate-600 whitespace-pre-wrap max-w-sm">
                          {quote.message || <span className="italic text-slate-400">No additional message.</span>}
                        </p>
                      </td>
                      <td className="p-4 text-center align-top">
                        <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-xs font-bold border border-amber-200">
                           <CheckCircle2 size={12} /> {quote.status || 'Pending'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
