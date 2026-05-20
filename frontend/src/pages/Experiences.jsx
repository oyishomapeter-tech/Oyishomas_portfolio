import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { experiences } from '../resources/experiences';

function Experiences() {
  return (
    <section id='experience' className='min-h-[calc(100vh-72px)] py-8 sm:py-10'>
      <div className='mx-auto w-full max-w-7xl py-10 px-4'>
        <SectionTitle title='Work Experience' />

        <div className='relative mt-10'>
          <div className='hidden lg:block absolute left-1/2 top-0 h-full w-px bg-linear-to-b from-sky-500/30 via-transparent to-violet-500/30' />
          <div className='hidden lg:block absolute left-1/2 top-10 h-3 w-3 -translate-x-1/2 rounded-full bg-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.4)]' />

          <div className='grid gap-6 lg:grid-cols-[1fr_40px_1fr]'>
            <div className='space-y-6'>
              {experiences.filter((_, index) => index % 2 === 0).map((experience) => (
                <div key={experience.id} className='rounded-4xl border border-white/10 bg-[#0f1b33]/80 p-6 sm:p-8 shadow-[0_30px_90px_rgba(10,25,47,0.18)]'>
                  <div className='mb-4 flex items-center justify-between gap-3'>
                    <span className='inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#072033]/80 px-3 py-2 text-[0.65rem] uppercase tracking-[0.2em] text-cyan-300'>
                      <span>📅</span>
                      {experience.period}
                    </span>
                    <div className='grid h-11 w-11 place-items-center rounded-3xl bg-linear-to-br from-sky-500 to-violet-500 text-white shadow-[0_20px_60px_rgba(56,189,248,0.3)]'>
                      <span className='text-xl'>💼</span>
                    </div>
                  </div>

                  <div>
                    <h3 className='text-xl sm:text-2xl font-semibold text-white'>{experience.title}</h3>
                    <p className='mt-1 text-sm text-violet-200'>{experience.company}</p>
                  </div>

                  <p className='mt-4 text-sm leading-7 text-slate-300'>{experience.description}</p>
                  <ul className='mt-4 space-y-2 text-sm text-slate-400'>
                    {experience.points?.map((point, idx) => (
                      <li key={idx} className='flex items-start gap-2'>
                        <span className='mt-1 text-cyan-400'>▹</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className='hidden lg:block' />

            <div className='space-y-6'>
              {experiences.filter((_, index) => index % 2 === 1).map((experience) => (
                <div key={experience.id} className='rounded-4xl border border-white/10 bg-[#0f1b33]/80 p-6 sm:p-8 shadow-[0_30px_90px_rgba(10,25,47,0.18)]'>
                  <div className='mb-4 flex items-center justify-between gap-3'>
                    <span className='inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#072033]/80 px-3 py-2 text-[0.65rem] uppercase tracking-[0.2em] text-cyan-300'>
                      <span>📅</span>
                      {experience.period}
                    </span>
                    <div className='grid h-11 w-11 place-items-center rounded-3xl bg-linear-to-br from-sky-500 to-violet-500 text-white shadow-[0_20px_60px_rgba(56,189,248,0.3)]'>
                      <span className='text-xl'>💼</span>
                    </div>
                  </div>

                  <div>
                    <h3 className='text-xl sm:text-2xl font-semibold text-white'>{experience.title}</h3>
                    <p className='mt-1 text-sm text-violet-200'>{experience.company}</p>
                  </div>

                  <p className='mt-4 text-sm leading-7 text-slate-300'>{experience.description}</p>
                  <ul className='mt-4 space-y-2 text-sm text-slate-400'>
                    {experience.points?.map((point, idx) => (
                      <li key={idx} className='flex items-start gap-2'>
                        <span className='mt-1 text-cyan-400'>▹</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experiences;
