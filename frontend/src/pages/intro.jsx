import React from 'react';

const iconClasses = 'inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:border-tertiary hover:text-tertiary';

export default function Intro() {
  return (
    <section id='home' className='min-h-[calc(100vh-72px)] flex items-center justify-center py-6 sm:py-8'>
      <div className='flex w-full max-w-5xl flex-col items-center justify-center text-center'>
        <div className='relative mb-8 flex h-64 w-64 sm:h-72 sm:w-72 items-center justify-center rounded-full border-4 border-tertiary/70 bg-[#0b172a] shadow-[0_0_120px_rgba(84,214,187,0.14)]'>
          <img
            src='https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80'
            alt='Profile'
            className='h-full w-full rounded-full object-cover'
          />
        </div>

        <p className='text-xs sm:text-sm uppercase tracking-[0.4em] text-tertiary'>Available for new opportunities</p>
        <h1 className='mt-4 text-4xl font-semibold tracking-tight text-transparent sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text bg-linear-to-r from-sky-400 to-violet-500'>Hey, I&apos;m Peter Oyishoma</h1>
        <p className='mx-auto mt-5 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8'>
          Full-stack developer & cybersecurity expert passionate about building secure, scalable applications and protecting digital infrastructure.
        </p>

        <div className='mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row'>
          <a href='#contact' className='rounded-full bg-tertiary px-7 py-3 text-sm font-medium text-white transition hover:bg-tertiary/90'>Contact me</a>
          <a href='#projects' className='rounded-full border border-white/10 px-7 py-3 text-sm text-white transition hover:border-tertiary hover:text-tertiary'>View work</a>
        </div>

        <div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
          <a href='https://github.com' target='_blank' rel='noreferrer' className={iconClasses}>
            <svg viewBox='0 0 24 24' fill='currentColor' className='h-5 w-5'>
              <path d='M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.088-.744.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.42-1.305.762-1.604-2.665-.3-5.466-1.333-5.466-5.93 0-1.31.47-2.38 1.236-3.22-.124-.303-.535-1.523.117-3.176 0 0 1.008-.323 3.3 1.23.957-.266 1.98-.399 3-.404 1.02.005 2.043.138 3 .404 2.29-1.553 3.296-1.23 3.296-1.23.653 1.653.242 2.873.119 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.803 5.625-5.475 5.92.431.37.815 1.1.815 2.22 0 1.604-.015 2.896-.015 3.29 0 .32.218.694.825.576C20.565 21.795 24 17.297 24 12c0-6.63-5.37-12-12-12z' />
            </svg>
          </a>
          <a href='https://linkedin.com' target='_blank' rel='noreferrer' className={iconClasses}>
            <svg viewBox='0 0 24 24' fill='currentColor' className='h-5 w-5'>
              <path d='M20.447 20.452H17.21V14.7c0-1.366-.025-3.125-1.906-3.125-1.906 0-2.197 1.486-2.197 3.017v5.86H9.13V9h3.094v1.56h.044c.43-.815 1.483-1.674 3.053-1.674 3.266 0 3.869 2.15 3.869 4.944v6.224zM5.337 7.433a1.79 1.79 0 1 1 0-3.58 1.79 1.79 0 0 1 0 3.58zm1.1 13.019H4.239V9h2.198v11.452zM22.225 0H1.771C.792 0 0 .768 0 1.71v20.58C0 23.232.792 24 1.771 24h20.451C23.2 24 24 23.232 24 22.29V1.71C24 .768 23.2 0 22.225 0z' />
            </svg>
          </a>
          <a href='https://twitter.com' target='_blank' rel='noreferrer' className={iconClasses}>
            <svg viewBox='0 0 24 24' fill='currentColor' className='h-5 w-5'>
              <path d='M24 4.557a9.83 9.83 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724 9.86 9.86 0 0 1-3.127 1.196 4.916 4.916 0 0 0-8.38 4.482A13.94 13.94 0 0 1 1.671 3.149a4.912 4.912 0 0 0 1.523 6.574A4.897 4.897 0 0 1 .96 9.149v.062a4.915 4.915 0 0 0 3.941 4.817 4.996 4.996 0 0 1-2.212.084 4.918 4.918 0 0 0 4.588 3.415A9.868 9.868 0 0 1 0 19.54a13.94 13.94 0 0 0 7.548 2.212c9.056 0 14.01-7.496 14.01-13.986 0-.21-.005-.423-.014-.633A10.012 10.012 0 0 0 24 4.557z' />
            </svg>
          </a>
          <a href='mailto:peter@example.com' className={iconClasses}>
            <svg viewBox='0 0 24 24' fill='currentColor' className='h-5 w-5'>
              <path d='M20 4H4c-1.11 0-2 .9-2 2v12c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4.99-8 5.013-8-5.013V6l8 5.002L20 6v2.99z' />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
