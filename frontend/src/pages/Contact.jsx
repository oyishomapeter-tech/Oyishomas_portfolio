import React from 'react';
import SectionTitle from '../components/SectionTitle';

function Contact() {
  return (
    <section id='contact' className='py-20'>
      <div className='text-center'>
        <h2 className='contact-heading mt-4 text-4xl font-semibold text-white sm:text-5xl'>
          <span className='text-cyan-400'>&gt;_</span> Start a secure product conversation
        </h2>
        <p className='contact-description mx-auto mt-4 max-w-2xl text-slate-300'>If you are building a growth-stage platform, let&apos;s discuss secure architecture, product resilience, and launch-ready engineering.</p>
      </div>

      <div className='mx-auto mt-14 max-w-4xl rounded-4xl border border-white/10 bg-[#0f1b33]/80 p-8 shadow-[0_24px_80px_rgba(10,25,47,0.18)]'>
        <div className='rounded-4xl border border-white/10 bg-[#0b172b]/80 px-4 py-3'>
          <div className='flex items-center gap-3'>
            <span className='h-3 w-3 rounded-full bg-[#ff5f56]' />
            <span className='h-3 w-3 rounded-full bg-[#ffbd2e]' />
            <span className='h-3 w-3 rounded-full bg-[#27c93f]' />
            <div className='ml-4 text-sm text-slate-500'>contact_form.sh</div>
          </div>
        </div>

        <div className='mt-6 space-y-6'>
          <div className='rounded-3xl border border-white/10 bg-[#0b172b]/80 p-5'>
            <p className='text-sm text-cyan-400'>$ name:</p>
            <input
              type='text'
              placeholder='John Doe'
              className='mt-3 w-full rounded-3xl border border-white/10 bg-[#0f172a]/90 px-4 py-3 text-slate-200 outline-none transition focus:border-tertiary'
            />
          </div>

          <div className='rounded-3xl border border-white/10 bg-[#0b172b]/80 p-5'>
            <p className='text-sm text-cyan-400'>$ email:</p>
            <input
              type='email'
              placeholder='john@example.com'
              className='mt-3 w-full rounded-3xl border border-white/10 bg-[#0f172a]/90 px-4 py-3 text-slate-200 outline-none transition focus:border-tertiary'
            />
          </div>

          <div className='rounded-3xl border border-white/10 bg-[#0b172b]/80 p-5'>
            <p className='text-sm text-cyan-400'>$ message:</p>
            <textarea
              placeholder='Your message here...'
              rows='5'
              className='mt-3 w-full rounded-3xl border border-white/10 bg-[#0f172a]/90 px-4 py-3 text-slate-200 outline-none transition focus:border-tertiary'
            />
          </div>

          <div className='rounded-3xl border border-white/10 bg-[#0b172b]/80 p-5'>
            <button className='contact-button flex w-full items-center justify-between rounded-3xl bg-linear-to-r from-cyan-500 via-sky-500 to-violet-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:opacity-95'>
              <span>._ ./send_secure_inquiry.sh</span>
              <span>✈️</span>
            </button>
          </div>

          <div className='rounded-3xl border border-white/10 bg-[#081424]/80 p-5'>
            <p className='text-sm text-emerald-300'>[INFO] System ready to receive transmission...</p>
            <p className='mt-2 text-sm text-slate-300'>[STATUS] All channels secured</p>
          </div>
        </div>

        <div className='mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-slate-400'>
          <span className='inline-flex items-center gap-2'>📧 contact@johndoe.dev</span>
          <span className='inline-flex items-center gap-2 text-slate-300'>&gt;_ Response time: &lt;24h</span>
        </div>
      </div>
    </section>
  );
}

export default Contact;

