'use client';

import { useState, useRef, useEffect } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const loadedAtRef = useRef<number | null>(null);

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setStatus('error');
      setFeedback('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    if (!subject) {
      setStatus('error');
      setFeedback('Please select a subject.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setStatus('error');
      setFeedback('Please enter a message of at least 10 characters.');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject,
          message: trimmedMessage,
          website,
          formLoadedAt: loadedAtRef.current,
        }),
      });

      const data = (await res.json()) as { success?: boolean; message?: string; error?: string };

      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Failed to send message. Please try again.');
        return;
      }

      setStatus('success');
      setFeedback(data.message || 'Thank you! Your message has been sent.');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Network error. Please check your connection and try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot field hidden from users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-[#232a34] mb-1">
          Name <span className="text-red-600">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2.5 rounded-[8px] border border-[#e8ebef] bg-white focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-[#232a34] mb-1">
          Email <span className="text-red-600">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2.5 rounded-[8px] border border-[#e8ebef] bg-white focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
          placeholder="your@email.com"
        />
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-[#232a34] mb-1">
          Subject <span className="text-red-600">*</span>
        </label>
        <select
          id="subject"
          name="subject"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full px-4 py-2.5 rounded-[8px] border border-[#e8ebef] bg-white focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
        >
          <option value="">Select a subject</option>
          <option value="feedback">General Feedback</option>
          <option value="bug">Report a Bug</option>
          <option value="suggestion">Suggest a Calculator</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[#232a34] mb-1">
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-4 py-2.5 rounded-[8px] border border-[#e8ebef] bg-white focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
          placeholder="Describe your question, bug report, or calculator suggestion..."
        />
      </div>

      {status === 'error' && feedback && (
        <div
          role="alert"
          className="flex items-start gap-2 p-3 rounded-[8px] bg-red-50 border border-red-200 text-sm text-red-700"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {status === 'success' && feedback && (
        <div
          role="status"
          className="flex items-start gap-2 p-3 rounded-[8px] bg-[#e7eeea] border border-[#076a50]/30 text-sm text-[#076a50]"
        >
          <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full py-3 bg-[#076a50] text-white font-semibold rounded-[8px] hover:bg-[#055540] disabled:opacity-60 transition-colors flex items-center justify-center gap-2"
      >
        <Send className="w-4 h-4" />
        {status === 'submitting' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}
