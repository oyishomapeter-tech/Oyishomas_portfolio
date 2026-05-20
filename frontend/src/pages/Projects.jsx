import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { projects } from '../resources/projects';

function Projects() {
  const [isSkillsExpanded, setIsSkillsExpanded] = React.useState(false);
  const [isProjectsExpanded, setIsProjectsExpanded] = React.useState(false);

  const allSkills = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'GraphQL', 'Docker', 'AWS', 'Tailwind CSS', 'Git'];
  const initialSkillsDisplay = 8;
  const displayedSkills = isSkillsExpanded ? allSkills : allSkills.slice(0, initialSkillsDisplay);

  const initialProjectsDisplay = 3;
  const displayedProjects = isProjectsExpanded ? projects : projects.slice(0, initialProjectsDisplay);

  return (
    <section id='projects' className='py-20'>
      <SectionTitle title='Skills & Projects' />

      <div className='mx-auto flex max-w-4xl flex-col items-center gap-6 text-center'>
        <div className='rounded-full border border-white/10 bg-[#0f1b33]/80 px-6 py-3 text-sm text-slate-300 shadow-[0_20px_60px_rgba(10,25,47,0.1)]'>
          <button className='mr-3 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 px-5 py-2 text-white shadow-lg shadow-sky-500/20'>Full-Stack Developer</button>
          <button className='rounded-full border border-white/10 px-5 py-2 text-slate-300 transition hover:border-tertiary hover:text-tertiary'>Cybersecurity Expert</button>
        </div>

        <div className='flex flex-wrap justify-center gap-3'>
          {displayedSkills.map((tool) => (
            <span key={tool} className='rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:border-tertiary hover:text-tertiary'>
              {tool}
            </span>
          ))}
        </div>

        {!isSkillsExpanded && allSkills.length > initialSkillsDisplay && (
          <button
            onClick={() => setIsSkillsExpanded(true)}
            className='rounded-full border border-tertiary/50 bg-tertiary/10 px-6 py-2 text-xs font-medium text-tertiary transition hover:border-tertiary hover:bg-tertiary/20'
          >
            + {allSkills.length - initialSkillsDisplay} More Skills
          </button>
        )}

        {isSkillsExpanded && (
          <button
            onClick={() => setIsSkillsExpanded(false)}
            className='rounded-full border border-tertiary/50 bg-tertiary/10 px-6 py-2 text-xs font-medium text-tertiary transition hover:border-tertiary hover:bg-tertiary/20'
          >
            Show Less Skills
          </button>
        )}
      </div>

      <div className='mt-12 grid gap-8 lg:grid-cols-3'>
        {displayedProjects.map((project) => (
          <div key={project.id} className='group overflow-hidden rounded-4xl border border-white/10 bg-[#0f1b33]/80 shadow-[0_24px_100px_rgba(10,25,47,0.18)] transition hover:-translate-y-1 hover:bg-[#12203a]'>
            <img src={project.image} alt={project.title} className='h-60 w-full object-cover transition duration-500 group-hover:scale-105' />
            <div className='p-6'>
              <h3 className='text-2xl font-semibold text-white'>{project.title}</h3>
              <p className='mt-4 text-slate-300 leading-7'>{project.description}</p>
              <div className='mt-6 flex flex-wrap gap-2'>
                {project.technologies.map((tech) => (
                  <span key={tech} className='rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300'>
                    {tech}
                  </span>
                ))}
              </div>
              <div className='mt-6 flex gap-3'>
                <a href={project.link} target='_blank' rel='noreferrer' className='rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-tertiary hover:text-tertiary'>Code</a>
                <a href={project.link} target='_blank' rel='noreferrer' className='rounded-full bg-tertiary px-4 py-2 text-sm font-medium text-white transition hover:bg-tertiary/90'>Live</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!isProjectsExpanded && projects.length > initialProjectsDisplay && (
        <div className='mt-10 flex justify-center'>
          <button
            onClick={() => setIsProjectsExpanded(true)}
            className='rounded-full border border-tertiary/50 bg-tertiary/10 px-8 py-3 text-sm font-medium text-tertiary transition hover:border-tertiary hover:bg-tertiary/20'
          >
            View {projects.length - initialProjectsDisplay} More Project{projects.length - initialProjectsDisplay > 1 ? 's' : ''}
          </button>
        </div>
      )}

      {isProjectsExpanded && (
        <div className='mt-10 flex justify-center'>
          <button
            onClick={() => setIsProjectsExpanded(false)}
            className='rounded-full border border-tertiary/50 bg-tertiary/10 px-8 py-3 text-sm font-medium text-tertiary transition hover:border-tertiary hover:bg-tertiary/20'
          >
            Show Less
          </button>
        </div>
      )}
    </section>
  );
}

export default Projects;
