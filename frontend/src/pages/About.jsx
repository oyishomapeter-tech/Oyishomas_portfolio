import React from 'react';
import SectionTitle from '../components/SectionTitle';

function About() {
  const skills = [
    'JavaScript',
    'React',
    'Node.js',
    'MongoDB',
    'Express',
    'AWS',
  ];

  const featureCards = [
    {
      title: 'Full-Stack Development',
      description: 'Building modern web applications with responsive interfaces, fast APIs, and clean architecture.',
    },
    {
      title: 'Cybersecurity',
      description: 'Securing systems with careful design, best practices, and ongoing threat awareness.',
    },
    {
      title: 'Performance Focused',
      description: 'Optimizing user experience with fast load times, efficient code, and scalable systems.',
    },
  ];

  return (
    <section id='about' className='min-h-[calc(100vh-72px)] flex items-center justify-center py-6 sm:py-8'>
      <div className='w-full max-w-6xl space-y-8'>
        <SectionTitle title='About Me' />

        <div className='mx-auto max-w-4xl space-y-6'>
          <div className='rounded-4xl border border-white/10 bg-[#0f1b33]/80 p-6 sm:p-8 shadow-[0_32px_120px_rgba(10,25,47,0.18)]'>
            <h3 className='text-3xl font-semibold text-white'>I&apos;m a passionate technologist.</h3>
            <p className='mt-5 text-slate-300 leading-7 sm:leading-8'>
              I bring a unique blend of full-stack development and cybersecurity expertise to every project. I build secure, scalable applications while maintaining strong UI and performance standards.
            </p>
            <p className='mt-5 text-slate-300 leading-7 sm:leading-8'>
              My work focuses on clean architecture, maintainable code, and robust security practices. I enjoy solving complex problems and delivering polished digital products.
            </p>
          </div>

          <div className='grid gap-5 lg:grid-cols-3'>
          {featureCards.map((feature) => (
            <div key={feature.title} className='rounded-4xl border border-white/10 bg-[#0f1b33]/80 p-8 text-left shadow-[0_24px_80px_rgba(10,25,47,0.18)] transition hover:border-tertiary hover:bg-[#17304b]'>
              <div className='mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-linear-to-br from-sky-400 to-violet-500 text-xl text-white'>
                •
              </div>
              <h4 className='text-xl font-semibold text-white'>{feature.title}</h4>
              <p className='mt-4 text-slate-300 leading-7'>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
    </section>
  );
}

export default About;
