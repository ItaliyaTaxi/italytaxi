'use client';

import { useRef, useState } from 'react';
import TaxiButton from './TaxiButton';
import Image from 'next/image';
import TurnstileWidget from './TurnstileWidget';
import { HONEYPOT_FIELD } from '@/lib/security/antiSpam';

// Must match TURNSTILE_ACTIONS.contact in lib/security/turnstile.ts.
const TURNSTILE_ACTION = 'contact-message';

export default function ContactFormSection() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [responseMsg, setResponseMsg] = useState('');
    /* Read from the DOM at submit time rather than held in state, so the
       input can be readOnly. A readOnly input fires no change event, so a
       controlled version of this field would never update and the honeypot
       would be dead; reading the node directly keeps it working while making
       it impossible for autofill or a password manager to put anything in
       it. A script that sets .value is still caught, which is the only thing
       the honeypot was ever meant to catch. */
    const honeypotRef = useRef<HTMLInputElement>(null);
    const [token, setToken] = useState('');
    // Bumped after each attempt: remounting the widget yields a fresh
    // challenge, since the previous token has already been redeemed.
    const [attempt, setAttempt] = useState(0);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...form,
                    source_form: 'Contact Page',
                    'cf-turnstile-response': token,
                    [HONEYPOT_FIELD]: honeypotRef.current?.value ?? '',
                }),
            });
            const data = await res.json();

            if (data.success) {
                setStatus('success');
                setResponseMsg(data.message);
                setForm({ name: '', email: '', phone: '', subject: '', message: '' });
            } else {
                setStatus('error');
                setResponseMsg(data.error || 'Something went wrong.');
                // The token has been spent; a retry needs a fresh challenge.
                setAttempt((n) => n + 1);
                setToken('');
            }
        } catch {
            setStatus('error');
            setResponseMsg('Failed to send. Please try again.');
            setAttempt((n) => n + 1);
            setToken('');
        }
    };

    return (
        <section className="py-24 bg-white font-inter">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Form Side */}
                    <div className="w-full lg:w-3/5 taxi-form-container animate-slide-left relative">
                        <div className="form-bg-stars">
                            <div className="form-star"></div>
                            <div className="form-star"></div>
                            <div className="form-star"></div>
                            <div className="form-star"></div>
                        </div>

                        <div className="relative z-10">
                            <header className="mb-10 text-center">
                                <p className="form-flicker-title">Send Us a <span>Message</span></p>
                                <h3 className="form-main-title">CONTACT US</h3>
                            </header>

                            {status === 'success' && (
                                <div className="mb-6 bg-green-500/10 border border-green-500/40 text-green-400 text-sm font-bold text-center p-4 rounded-xl">
                                    {responseMsg}
                                </div>
                            )}
                            {status === 'error' && (
                                <div className="mb-6 bg-red-500/10 border border-red-500/40 text-red-400 text-sm font-bold text-center p-4 rounded-xl">
                                    {responseMsg}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <label className="taxi-form-label">Full Name</label>
                                    <input name="name" type="text" placeholder="John Doe" value={form.name} onChange={handleChange} required className="taxi-form-input" />
                                </div>
                                <div className="space-y-1">
                                    <label className="taxi-form-label">Email Address</label>
                                    <input name="email" type="email" placeholder="john@example.com" value={form.email} onChange={handleChange} required className="taxi-form-input" />
                                </div>
                                <div className="space-y-1">
                                    <label className="taxi-form-label">Phone Number</label>
                                    <input name="phone" type="tel" placeholder="+39 XXX XXX XXXX" value={form.phone} onChange={handleChange} className="taxi-form-input" />
                                </div>
                                <div className="space-y-1">
                                    <label className="taxi-form-label">Subject</label>
                                    <input name="subject" type="text" placeholder="How can we help?" value={form.subject} onChange={handleChange} required className="taxi-form-input" />
                                </div>
                                <div className="md:col-span-2 space-y-1">
                                    <label className="taxi-form-label">Message</label>
                                    <textarea name="message" rows={4} placeholder="Write your message here..." value={form.message} onChange={handleChange} required className="taxi-form-input resize-none h-32" />
                                </div>
                                {/* Honeypot: off-screen, out of the tab order and the
                                    accessibility tree, so only a bot fills it.
                                    readOnly plus the vendor opt-out attributes
                                    below mean no autofill and no password manager
                                    can write to it — see lib/security/antiSpam.ts
                                    for the booking this once cost. */}
                                <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                                    <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
                                    <input
                                        ref={honeypotRef}
                                        id={HONEYPOT_FIELD}
                                        name={HONEYPOT_FIELD}
                                        type="text"
                                        tabIndex={-1}
                                        autoComplete="off"
                                        readOnly
                                        defaultValue=""
                                        data-lpignore="true"
                                        data-1p-ignore="true"
                                        data-bwignore="true"
                                        data-form-type="other"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <TurnstileWidget
                                        key={attempt}
                                        action={TURNSTILE_ACTION}
                                        onToken={setToken}
                                    />
                                </div>

                                <div className="md:col-span-2 mt-4">
                                    <TaxiButton type="submit" disabled={status === 'loading' || !token} className="w-full py-5 text-base relative overflow-hidden group">
                                        <span className="relative z-10">
                                            {status === 'loading' ? 'Sending...' : !token ? 'Verifying...' : 'Send Message'}
                                        </span>
                                        <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-[-20deg]"></div>
                                    </TaxiButton>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Image / Stats Side */}
                    <div className="w-full lg:w-2/5 flex flex-col gap-8 animate-slide-left [animation-delay:0.3s]">
                        <div className="relative h-[350px] rounded-[2.5rem] overflow-hidden shadow-2xl">
                            <Image src="/images/hero.webp" alt="taxi Ride in Italy" fill loading="lazy" sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
                            <div className="absolute inset-0 bg-navy/40 flex items-center justify-center">
                                <div className="text-center p-8">
                                    <div className="text-5xl font-extrabold text-gold mb-2">24/7</div>
                                    <div className="text-white font-bold uppercase tracking-[0.3em] text-sm">Always Online</div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-navy p-10 rounded-[2.5rem] shadow-xl text-white">
                            <h4 className="text-xl font-bold mb-6 flex items-center gap-3">
                                <div className="w-2 h-2 bg-gold animate-pulse rounded-full" />
                                Live Availability
                            </h4>
                            <p className="text-gray-400 text-sm leading-relaxed mb-8">
                                Our support team is currently active and ready to process your booking. Typical response time for queries is under 15 minutes during daylight hours.
                            </p>
                            <div className="flex items-center gap-4 border-t border-white/10 pt-8">
                                <div className="text-gold font-bold text-3xl">99%</div>
                                <div className="text-xs font-bold uppercase tracking-widest text-gray-400">Response Rate <br />Successfully Maintained</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
