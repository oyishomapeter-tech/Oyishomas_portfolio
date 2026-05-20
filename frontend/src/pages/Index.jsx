import React from 'react';
import Header from '../components/Header';
import Intro from './intro';
import About from './About';
import Experiences from './Experiences';
import Projects from './projects';
import Courses from './Courses';
import Contact from './Contact';
import Footer from './Footer';

export default function Home() {
  return (
    <div className='bg-primary text-white min-h-screen'>
      <Header />
      <main className='mx-auto w-full max-w-full px-4 sm:px-6 lg:px-8'>
        <div className='mx-auto max-w-7xl'>
          <Intro />
          <About />
          <Experiences />
          <Projects />
          <Courses />
          <Contact />
          <Footer />
        </div>
      </main>
    </div>
  );
} 