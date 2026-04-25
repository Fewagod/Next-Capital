
import React, { useState } from 'react';

interface NewsletterModalProps {
  onClose: () => void;
}

const NewsletterModal: React.FC<NewsletterModalProps> = ({ onClose }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative bg-background-light dark:bg-background-dark w-full max-w-lg p-10 md:p-14 rounded-sm shadow-2xl animate-fade-in-up">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-black dark:hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </svg>
        </button>

        {status === 'success' ? (
          <div className="text-center py-10">
            <div className="w-16 h-16 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white dark:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
              </svg>
            </div>
            <h2 className="serif-text text-3xl mb-4">You're on the list.</h2>
            <p className="text-gray-500">Welcome to the inner circle of African tech.</p>
          </div>
        ) : (
          <>
            <h2 className="serif-text text-4xl mb-6">The Next Weekly</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              Join 11,000+ investors and founders receiving deep-dives into the most promising tech startups in Africa.
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full bg-white dark:bg-zinc-900 border-2 border-gray-200 dark:border-gray-800 px-5 py-4 focus:border-black dark:focus:border-white focus:ring-0 transition-colors"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button 
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-primary text-white py-4 font-bold uppercase tracking-widest text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {status === 'submitting' ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
            <p className="text-[10px] text-gray-400 mt-6 text-center uppercase tracking-widest">
              No spam. Unsubscribe anytime.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default NewsletterModal;
