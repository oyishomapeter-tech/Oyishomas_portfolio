import React from 'react';

function SectionTitle({ title }) {
  return (
    <div className='section-title-wrapper py-4 sm:py-6'>
      <div className='mx-auto flex max-w-3xl items-center justify-center gap-2 sm:gap-3 px-4'>
        <div className='section-title-line h-0.5 w-8 sm:w-16 rounded-full bg-tertiary' />
        <h2 className='section-title-text text-2xl sm:text-3xl font-semibold text-white whitespace-nowrap'>{title}</h2>
        <div className='section-title-line h-0.5 w-8 sm:w-16 rounded-full bg-secondary' />
      </div>
    </div>
  );
}

export default SectionTitle;

