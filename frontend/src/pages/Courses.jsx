import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { courses } from '../resources/courses';

function Courses() {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const initialDisplay = 2;
  const displayedCourses = isExpanded ? courses : courses.slice(0, initialDisplay);

  return (
    <section id='courses' className='py-20'>
      <SectionTitle title='Certifications' />

      <div className='grid gap-8 md:grid-cols-2'>
        {displayedCourses.map((course) => (
          <div key={course.id} className='rounded-4xl border border-white/10 bg-[#0f1b33]/80 p-8 shadow-[0_24px_80px_rgba(10,25,47,0.18)]'>
            <div className='flex items-center justify-between gap-4'>
              <div className='flex items-center gap-3'>
                <div className='grid h-12 w-12 place-items-center rounded-3xl bg-linear-to-br from-sky-500 to-violet-500 text-white shadow-[0_16px_40px_rgba(84,214,187,0.2)]'>
                  <span className='text-lg'>🎖</span>
                </div>
                <span className='rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-300'>
                  {course.category}
                </span>
              </div>
              <span className='rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300'>
                Verified
              </span>
            </div>

            <h3 className='mt-8 text-2xl font-semibold text-white'>{course.title}</h3>
            <p className='mt-3 text-slate-400'>{course.issuer}</p>
            <p className='mt-2 text-slate-500'>Obtained: {course.obtained}</p>

            <a
              href={course.link}
              target='_blank'
              rel='noreferrer'
              className='mt-8 inline-flex w-full items-center justify-center rounded-3xl bg-white px-4 py-3 text-sm font-medium text-slate-950 transition hover:bg-slate-100'
            >
              View Credential
            </a>
          </div>
        ))}
      </div>

      {!isExpanded && courses.length > initialDisplay && (
        <div className='mt-10 flex justify-center'>
          <button
            onClick={() => setIsExpanded(true)}
            className='rounded-full border border-tertiary/50 bg-tertiary/10 px-8 py-3 text-sm font-medium text-tertiary transition hover:border-tertiary hover:bg-tertiary/20'
          >
            View {courses.length - initialDisplay} More Certification{courses.length - initialDisplay > 1 ? 's' : ''}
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

      <div className='mt-12 grid gap-6 md:grid-cols-4'>
        {[
          { label: 'Certifications', value: '6+' },
          { label: 'Years Experience', value: '5+' },
          { label: 'Projects Completed', value: '50+' },
          { label: 'Security Audits', value: '30+' },
        ].map((stat) => (
          <div key={stat.label} className='rounded-4xl border border-white/10 bg-[#0f1b33]/80 p-8 text-center text-slate-300 shadow-[0_24px_80px_rgba(10,25,47,0.18)]'>
            <p className='text-4xl font-semibold text-white'>{stat.value}</p>
            <p className='mt-3 text-sm uppercase tracking-[0.2em]'>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;
