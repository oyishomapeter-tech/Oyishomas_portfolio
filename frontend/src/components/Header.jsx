import React from 'react';

export default function Header({ isLightMode, onToggleTheme }) {
  return (
    <header className={`${isLightMode ? 'bg-white/90 border-slate-200 text-slate-900' : 'bg-primary/90 border-white/10 text-white'} sticky top-0 z-30 border-b backdrop-blur-xl`}>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-6 py-4'>
        <div className={`${isLightMode ? 'text-slate-950' : 'text-white'} text-xl font-semibold tracking-[0.2em]`}>
          OYISHOMA
        </div>
        <nav className={`${isLightMode ? 'text-slate-700' : 'text-slate-200'} hidden items-center gap-8 text-sm md:flex ml-auto mr-6`}>
          <a href='#home' className='transition hover:text-tertiary'>Home</a>
          <a href='#about' className='transition hover:text-tertiary'>About</a>
          <a href='#experience' className='transition hover:text-tertiary'>Experience</a>
          <a href='#projects' className='transition hover:text-tertiary'>Projects</a>
          <a href='#courses' className='transition hover:text-tertiary'>Certifications</a>
          <a href='#contact' className='transition hover:text-tertiary'>Contact</a>
        </nav>
        <button
          type='button'
          onClick={onToggleTheme}
          className={`${isLightMode ? 'bg-slate-100 text-slate-950 border-slate-300 hover:bg-slate-200' : 'bg-white/5 text-tertiary border border-tertiary/60 hover:bg-tertiary/15'} inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition`}
        >
          {isLightMode ? 'Dark mode' : 'Light mode'}
        </button>
      </div>
    </header>
  );
}
