import React from 'react';

export default function Header() {
  return (
    <header className='sticky top-0 z-30 border-b border-white/10 bg-primary/90 backdrop-blur-xl'>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-6 py-4'>
        <div className='text-xl font-semibold tracking-[0.2em] text-white'>OYISHOMA</div>
        <nav className='hidden items-center gap-8 text-sm text-slate-200 md:flex'>
          <a href='#home' className='transition hover:text-tertiary'>Home</a>
          <a href='#about' className='transition hover:text-tertiary'>About</a>
          <a href='#experience' className='transition hover:text-tertiary'>Experience</a>
          <a href='#projects' className='transition hover:text-tertiary'>Projects</a>
          <a href='#courses' className='transition hover:text-tertiary'>Courses</a>
          <a href='#contact' className='transition hover:text-tertiary'>Contact</a>
        </nav>
        <a href='#contact' className='rounded-full border border-tertiary px-4 py-2 text-sm text-tertiary transition hover:bg-tertiary/10'>Talk</a>
      </div>
    </header>
  );
}
