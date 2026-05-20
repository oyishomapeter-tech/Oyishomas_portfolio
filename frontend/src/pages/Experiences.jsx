import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { experiences } from '../resources/experiences';

function Experiences() {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const initialDisplay = 2;
  const displayedExperiences = isExpanded ? experiences : experiences.slice(0, initialDisplay);

  return (
    <section id='experience' className='py-20'>
      <SectionTitle title='Work Experience' />

      <div className='relative mx-auto grid max-w-6xl gap-10 px-4 lg:px-0 lg:grid-cols-[1fr_40px_1fr]'>
        <div className='hidden lg:block'>
          <div className='absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-slate-600' />
        </div>

        <div className='space-y-10'>
          {displayedExperiences.filter((_, index) => index % 2 === 0).map((experience) => (
            <div key={experience.id} className='rounded-4xl border border-white/10 bg-[#0f1b33]/80 p-8 shadow-[0_24px_80px_rgba(10,25,47,0.18)]'>
              <div className='flex items-center justify-between gap-4'>
                <span className='inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#072033]/80 px-3 py-2 text-xs uppercase tracking-[0.25em] text-tertiary'>
                  <span>📅</span>
                  {experience.period}
                </span>
              </div>

              <div className='mt-6 flex items-center gap-4'>
                <div className='grid h-12 w-12 place-items-center rounded-3xl bg-linear-to-br from-sky-500 to-violet-500 text-white shadow-[0_16px_40px_rgba(84,214,187,0.2)]'>
                  <span>🛡️</span>
                </div>
                <div>
                  <h3 className='text-2xl font-semibold text-white'>{experience.title}</h3>
                  <p className='text-slate-400'>{experience.company}</p>
                </div>
              </div>

              <p className='mt-6 text-slate-300 leading-7'>{experience.description}</p>
              <ul className='mt-6 space-y-3 text-slate-400'>
                {experience.points?.map((point, idx) => (
                  <li key={idx} className='flex items-start gap-3'>
                    <span className='mt-1 text-tertiary'>•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className='hidden lg:flex justify-center'>
          <div className='relative h-full w-px bg-slate-700'>
            <div className='absolute left-1/2 top-0 h-6 w-6 -translate-x-1/2 rounded-full bg-tertiary shadow-[0_0_20px_rgba(84,214,187,0.4)]' />
          </div>
        </div>

        <div className='space-y-10'>
          {displayedExperiences.filter((_, index) => index % 2 === 1).map((experience) => (
            <div key={experience.id} className='rounded-4xl border border-white/10 bg-[#0f1b33]/80 p-8 shadow-[0_24px_80px_rgba(10,25,47,0.18)]'>
              <div className='flex items-center justify-between gap-4'>
                <span className='inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#072033]/80 px-3 py-2 text-xs uppercase tracking-[0.25em] text-tertiary'>
                  <span>📅</span>
                  {experience.period}
                </span>
              </div>

              <div className='mt-6 flex items-center gap-4'>
                <div className='grid h-12 w-12 place-items-center rounded-3xl bg-linear-to-br from-sky-500 to-violet-500 text-white shadow-[0_16px_40px_rgba(84,214,187,0.2)]'>
                  <span>🛡️</span>
                </div>
                <div>
                  <h3 className='text-2xl font-semibold text-white'>{experience.title}</h3>
                  <p className='text-slate-400'>{experience.company}</p>
                </div>
              </div>

              <p className='mt-6 text-slate-300 leading-7'>{experience.description}</p>
              <ul className='mt-6 space-y-3 text-slate-400'>
                {experience.points?.map((point, idx) => (
                  <li key={idx} className='flex items-start gap-3'>
                    <span className='mt-1 text-tertiary'>•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {!isExpanded && experiences.length > initialDisplay && (
        <div className='mt-10 flex justify-center'>
          <button
            onClick={() => setIsExpanded(true)}
            className='rounded-full border border-tertiary/50 bg-tertiary/10 px-8 py-3 text-sm font-medium text-tertiary transition hover:border-tertiary hover:bg-tertiary/20'
          >
            View {experiences.length - initialDisplay} More Experience{experiences.length - initialDisplay > 1 ? 's' : ''}
          </button>
        </div>
      )}

      {isExpanded && (
        <div className='mt-10 flex justify-center'>
          <button
            onClick={() => setIsExpanded(false)}
            className='rounded-full border border-tertiary/50 bg-tertiary/10 px-8 py-3 text-sm font-medium text-tertiary transition hover:border-tertiary hover:bg-tertiary/20'
          >
            Show Less
          </button>
        </div>
      )}
    </section>
  );
}

export default Experiences;
