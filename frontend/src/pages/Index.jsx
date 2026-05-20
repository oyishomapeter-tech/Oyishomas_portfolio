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
  const [isLightMode, setIsLightMode] = React.useState(false);

  return (
    <div className={`${isLightMode ? 'bg-slate-100 text-slate-950' : 'bg-primary text-white'} min-h-screen ${isLightMode ? 'light' : ''}`}>
      <Header isLightMode={isLightMode} onToggleTheme={() => setIsLightMode((prev) => !prev)} />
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