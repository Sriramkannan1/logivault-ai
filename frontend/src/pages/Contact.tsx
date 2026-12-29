import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Mail, Phone, AlertCircle, CheckCircle2, Send, Minus, Plus } from 'lucide-react';
import { InstagramIcon } from '../components/icons/SocialIcons';

const FAQS = [
  {
    id: '1',
    num: '01',
    question: 'What is LogivaultAI?',
    answer:
      'LogivaultAI is the company behind a growing ecosystem of AI-powered software products. We engineer specialized platforms that convert complex domain workflows into autonomous, high-signal software.',
  },
  {
    id: '2',
    num: '02',
    question: 'What products does LogivaultAI build?',
    answer:
      'LogivaultAI develops independent, specialized AI platforms and autonomous software systems engineered to transform complex domain workflows into intelligent, production-grade tools.',
  },
  {
    id: '3',
    num: '03',
    question: 'Where can I try your products?',
    answer:
      'Each product has its own dedicated application URL accessible directly from its LogivaultAI product page or catalogue listing.',
  },
  {
    id: '4',
    num: '04',
    question: 'Can I collaborate with LogivaultAI?',
    answer:
      'Yes. Use the contact form below to submit a business inquiry, strategic partnership proposal, or domain collaboration idea.',
  },
  {
    id: '5',
    num: '05',
    question: 'How can I join the team?',
    answer:
      'Select "Join the Team" in the inquiry reason dropdown on our contact form and include your background, GitHub/portfolio link, and what you are eager to build.',
  },
  {
    id: '6',
    num: '06',
    question: 'How can I contact LogivaultAI directly?',
    answer:
      'You can email info.logivaultai@gmail.com, call +91 82201 22805, or message our official Instagram handle @logivault.ai.',
  },
];

export default function Contact() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    reason: 'General Inquiry',
    message: '',
  });
  const [submitState, setSubmitState] = useState<{ status: 'idle' | 'error' | 'opening'; message?: string }>({
    status: 'idle',
  });
  const [openFaq, setOpenFaq] = useState<string | null>('1');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('type') === 'careers' || location.hash === '#contact-form') {
      setFormData((prev) => ({ ...prev, reason: 'Join the Team' }));
      if (location.hash === '#contact-form') {
        const el = document.getElementById('contact-form');
        if (el) {
          setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 200);
        }
      }
    }
  }, [location]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitState({ status: 'idle' });

    if (!formData.name.trim()) {
      return setSubmitState({ status: 'error', message: 'Please enter your full name.' });
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      return setSubmitState({ status: 'error', message: 'Please enter a valid email address.' });
    }
    if (!formData.message.trim()) {
      return setSubmitState({ status: 'error', message: 'Please enter a message before sending.' });
    }

    setSubmitState({ status: 'opening', message: 'Launching your email client...' });
    const subject = encodeURIComponent(`[LogivaultAI ${formData.reason}] - ${formData.name}`);
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company || 'N/A'}\nInquiry Type: ${formData.reason}\n\nMessage:\n${formData.message}\n\n---\nSent via LogivaultAI Corporate Portal`;
    const mailto = `mailto:info.logivaultai@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
    setTimeout(() => {
      window.location.href = mailto;
    }, 400);
  };

  return (
    <div className="animate-in fade-in duration-500 pb-24 max-w-5xl mx-auto">
      <section className="text-center pt-8 pb-16 max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-company-purple/20 bg-company-purple/5 text-company-purple text-xs font-semibold uppercase tracking-wider mb-6"
        >
          <Sparkles size={13} /> Direct Communications
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-6xl font-display text-company-dark tracking-tight mb-5 leading-tight"
        >
          Let&apos;s build something intelligent.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-base sm:text-lg text-company-muted font-light leading-relaxed max-w-2xl mx-auto"
        >
          Have a product idea, business inquiry, partnership opportunity, or simply want to connect with LogivaultAI?
        </motion.p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 mb-16">
        <a
          href="mailto:info.logivaultai@gmail.com"
          className="group bg-white border border-gray-200/80 hover:border-company-purple/40 rounded-2xl p-6 transition-all shadow-sm hover:shadow-md flex flex-col items-center text-center"
        >
          <div className="w-12 h-12 rounded-xl bg-gray-50 group-hover:bg-company-purple/10 border border-gray-200 group-hover:border-company-purple/20 flex items-center justify-center text-gray-600 group-hover:text-company-purple mb-4 transition-all">
            <Mail size={20} />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Email Direct</span>
          <span className="text-sm font-semibold text-company-dark group-hover:text-company-purple transition-colors">
            info.logivaultai@gmail.com
          </span>
        </a>

        <a
          href="tel:+918220122805"
          className="group bg-white border border-gray-200/80 hover:border-company-purple/40 rounded-2xl p-6 transition-all shadow-sm hover:shadow-md flex flex-col items-center text-center"
        >
          <div className="w-12 h-12 rounded-xl bg-gray-50 group-hover:bg-company-purple/10 border border-gray-200 group-hover:border-company-purple/20 flex items-center justify-center text-gray-600 group-hover:text-company-purple mb-4 transition-all">
            <Phone size={20} />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Phone / WhatsApp</span>
          <span className="text-sm font-semibold text-company-dark group-hover:text-company-purple transition-colors">
            +91 82201 22805
          </span>
        </a>

        <a
          href="https://www.instagram.com/logivault.ai/"
          target="_blank"
          rel="noopener noreferrer"
          className="group bg-white border border-gray-200/80 hover:border-company-purple/40 rounded-2xl p-6 transition-all shadow-sm hover:shadow-md flex flex-col items-center text-center"
        >
          <div className="w-12 h-12 rounded-xl bg-gray-50 group-hover:bg-company-purple/10 border border-gray-200 group-hover:border-company-purple/20 flex items-center justify-center text-gray-600 group-hover:text-company-purple mb-4 transition-all">
            <InstagramIcon size={20} />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Social Channel</span>
          <span className="text-sm font-semibold text-company-dark group-hover:text-company-purple transition-colors">
            @logivault.ai
          </span>
        </a>
      </section>

      <section id="contact-form" className="px-6 mb-24 scroll-mt-28">
        <div className="bg-white border border-gray-200 rounded-3xl p-8 sm:p-12 shadow-sm">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-display text-company-dark mb-2">Send a Transmission</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-company-dark mb-2">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Mercer"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-company-purple focus:ring-2 focus:ring-company-purple/10 outline-none text-sm transition-all bg-gray-50/50 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-company-dark mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-company-purple focus:ring-2 focus:ring-company-purple/10 outline-none text-sm transition-all bg-gray-50/50 focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-company-dark mb-2">
                  Organization / Company <span className="text-gray-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="e.g. Organization / Independent"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-company-purple focus:ring-2 focus:ring-company-purple/10 outline-none text-sm transition-all bg-gray-50/50 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-company-dark mb-2">
                  Reason for Inquiry <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-company-purple focus:ring-2 focus:ring-company-purple/10 outline-none text-sm transition-all bg-gray-50/50 focus:bg-white"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Product Inquiry">Product Inquiry</option>
                  <option value="Business Inquiry">Business Inquiry</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Join the Team">Join the Team</option>
                  <option value="Technical Inquiry">Technical Inquiry</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-company-dark mb-2">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="How can LogivaultAI help you achieve your goals?"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-company-purple focus:ring-2 focus:ring-company-purple/10 outline-none text-sm transition-all bg-gray-50/50 focus:bg-white resize-none"
              />
            </div>

            {submitState.status === 'error' && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle size={16} />
                {submitState.message}
              </div>
            )}

            {submitState.status === 'opening' && (
              <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-xs flex items-center gap-2">
                <CheckCircle2 size={16} />
                {submitState.message}
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-company-purple hover:bg-company-indigo text-white px-8 py-3.5 rounded-full font-medium transition-all shadow-md shadow-company-purple/20 hover:-translate-y-0.5 text-sm"
              >
                <Send size={16} /> Send Mail
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="px-6 mb-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-company-purple mb-2">Knowledge Base</div>
            <h2 className="text-3xl font-display text-company-dark">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="border border-gray-200/80 rounded-2xl bg-white overflow-hidden transition-colors hover:border-company-purple/30"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 group"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-display text-company-purple/60 group-hover:text-company-purple transition-colors">
                        {faq.num}
                      </span>
                      <span className="text-base font-semibold text-company-dark group-hover:text-company-purple transition-colors">
                        {faq.question}
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 group-hover:bg-company-purple/10 group-hover:text-company-purple transition-colors shrink-0">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-6 pb-6 pt-1 text-sm text-gray-600 font-light leading-relaxed border-t border-gray-100 pl-14">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
