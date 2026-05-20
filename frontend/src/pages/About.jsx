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
      title: 'Product-led engineering',
      description: 'Build modern web applications with scalable architecture, fast APIs, and polished user experiences.',
    },
    {
      title: 'Security-first systems',
      description: 'Design secure workflows, reduce risk, and keep infrastructure protected across every release.',
    },
    {
      title: 'Reliable performance',
      description: 'Deliver fast, stable applications optimized for traffic spikes, low latency, and strong availability.',
    },
  ];

  return (
    <section id='about' className='min-h-[calc(100vh-72px)] flex items-center justify-center mt-10 py-6 sm:py-8'>
      <div className='mx-auto w-full max-w-7xl py-10 px-4'>
        <SectionTitle title='About Me' />

        <div className='mx-auto max-w-4xl space-y-6'>
          <div className='rounded-4xl border border-white/10 bg-[#0f1b33]/80 p-6 sm:p-8 shadow-[0_32px_120px_rgba(10,25,47,0.18)]'>
            <h3 className='text-3xl font-semibold text-white'>Engineering secure digital products.</h3>
            <p className='mt-5 text-slate-300 leading-7 sm:leading-8'>
              I partner with growth-stage teams to build resilient software that performs under heavy load and resists modern threats.
            </p>
            <p className='mt-5 text-slate-300 leading-7 sm:leading-8'>
              From secure architecture to polished interfaces, I focus on delivering products that users trust, teams can scale, and stakeholders can rely on.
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
