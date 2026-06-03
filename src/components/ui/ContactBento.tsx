'use client';

import React, { useState } from 'react';
import { contactLinks } from '@/lib/data';

export const ContactBento = () => {
  const github = contactLinks[1];
  const linkedin = contactLinks[2];
  const resume = contactLinks[3];

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    const target = e.currentTarget;
    const formData = new FormData(target);
    const object = Object.fromEntries(formData);
    object.access_key = "e7ade4e4-7262-4974-a986-6c3f762f1d56";
    const json = JSON.stringify(object);
    
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: json
      });
      
      const result = await res.json();
      
      if (result.success) {
        setStatus('success');
        target.reset(); // clear all input columns
        setTimeout(() => setStatus('idle'), 5000); // Reset to idle after 5 seconds
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (err: unknown) {
      console.error(err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="w-full max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4">
      
      {/* 1. CONTACT FORM - col-span-2, row-span-2 */}
      <form 
        onSubmit={handleSubmit}
        className="md:col-span-2 md:row-span-2 bg-[var(--card)] backdrop-blur-md border border-[var(--card-border)] rounded-3xl p-5 md:p-6 relative overflow-hidden group transition-all duration-500 hover:border-[var(--accent)] flex flex-col justify-between min-h-[260px] shadow-[var(--clay-shadow)]"
      >
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ background: 'radial-gradient(circle at 80% 80%, rgba(232,86,42,0.05) 0%, transparent 60%)' }} />
        
        <div className="relative z-10 mb-4">
          <h2 className="font-syne font-extrabold text-2xl md:text-3xl leading-[0.9] tracking-tighter text-[var(--text)]">
            SEND A<br /><span className="text-[var(--accent)]">MESSAGE.</span>
          </h2>
        </div>

        <div className="relative z-10 flex flex-col gap-2 md:gap-3 flex-grow">
          <input 
            type="text" 
            name="name" 
            placeholder="Your Name" 
            required 
            className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)] transition-colors placeholder:text-[var(--text2)]"
          />
          <input 
            type="email" 
            name="email" 
            placeholder="Your Email" 
            required 
            className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)] transition-colors placeholder:text-[var(--text2)]"
          />
          <textarea 
            name="message" 
            placeholder="How can I help you?" 
            required 
            rows={2}
            className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)] transition-colors placeholder:text-[var(--text2)] resize-none"
          />
        </div>
        
        <div className="relative z-10 mt-3 md:mt-4">
          <button 
            type="submit" 
            disabled={status === 'loading' || status === 'success'}
            className="w-full bg-[var(--accent)] text-white font-bold py-2 md:py-3 px-6 rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(232,86,42,0.3)]"
          >
            {status === 'idle' && 'Send Message'}
            {status === 'loading' && 'Sending...'}
            {status === 'success' && 'Message Sent! ✓'}
            {status === 'error' && 'Error. Try Again'}
          </button>
        </div>
      </form>

      {/* 2. GITHUB - col-span-1, row-span-1 */}
      <a 
        href={github.href}
        target="_blank"
        rel="noopener noreferrer"
        className="md:col-span-1 md:row-span-1 bg-[var(--card)] backdrop-blur-md border border-[var(--card-border)] rounded-3xl p-6 relative overflow-hidden group transition-all duration-500 hover:-translate-y-2 hover:border-[#1c1a17] dark:hover:border-[#ffffff] hover:shadow-[0_10px_40px_-10px_rgba(28,26,23,0.1)] dark:hover:shadow-[0_10px_40px_-10px_rgba(255,255,255,0.1)] flex flex-col items-center justify-center min-h-[160px] shadow-[var(--clay-shadow)]"
      >
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(100,100,100,0.05) 0%, transparent 60%)' }} />
        <div className="relative z-10 flex flex-col items-center">
          <span className="text-3xl text-[var(--text)] group-hover:text-[var(--text)] transition-colors duration-300 mb-3 block transform group-hover:scale-110">
            {github.icon}
          </span>
          <span className="font-mono text-[11px] tracking-widest uppercase text-[var(--text2)] group-hover:text-[var(--text)] transition-colors">
            {github.label}
          </span>
        </div>
      </a>

      {/* 3. LINKEDIN - col-span-1, row-span-1 */}
      <a 
        href={linkedin.href}
        target="_blank"
        rel="noopener noreferrer"
        className="md:col-span-1 md:row-span-1 bg-[var(--card)] backdrop-blur-md border border-[var(--card-border)] rounded-3xl p-6 relative overflow-hidden group transition-all duration-500 hover:-translate-y-2 hover:border-[#0077b5] hover:shadow-[0_10px_40px_-10px_rgba(0,119,181,0.2)] flex flex-col items-center justify-center min-h-[160px] shadow-[var(--clay-shadow)]"
      >
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(0,119,181,0.15) 0%, transparent 60%)' }} />
        <div className="relative z-10 flex flex-col items-center">
          <span className="text-3xl text-[var(--text)] group-hover:text-[#0077b5] transition-colors duration-300 mb-3 block transform group-hover:scale-110">
            {linkedin.icon}
          </span>
          <span className="font-mono text-[11px] tracking-widest uppercase text-[var(--text2)] group-hover:text-[#0077b5] transition-colors">
            {linkedin.label}
          </span>
        </div>
      </a>

      {/* 4. RESUME - col-span-2, row-span-1 */}
      <a 
        href={resume.href}
        download
        className="md:col-span-2 md:row-span-1 bg-[var(--card)] backdrop-blur-md border border-[var(--card-border)] rounded-3xl p-6 relative overflow-hidden group transition-all duration-500 hover:-translate-y-2 hover:border-[var(--accent)] hover:shadow-[0_10px_40px_-10px_rgba(232,86,42,0.2)] flex items-center justify-between min-h-[140px] shadow-[var(--clay-shadow)]"
      >
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ background: 'radial-gradient(circle at 0% 50%, rgba(232,86,42,0.1) 0%, transparent 80%)' }} />
        
        <div className="relative z-10 flex flex-col justify-center">
          <span className="text-[var(--text2)] text-sm mb-1">{resume.label}</span>
          <span className="font-syne font-bold text-2xl text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
            {resume.value}
          </span>
        </div>
        
        <div className="relative z-10 w-12 h-12 rounded-full border border-[var(--text2)] flex items-center justify-center text-[var(--text)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white transition-all duration-500">
          <span className="text-xl transform group-hover:translate-y-[2px] transition-transform">
            {resume.icon}
          </span>
        </div>
      </a>

    </div>
  );
};

export default ContactBento;
