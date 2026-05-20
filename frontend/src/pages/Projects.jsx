import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { projects } from '../resources/projects';

function Projects() {
  const [selectedTab, setSelectedTab] = React.useState('engineering');
  const [isSkillsExpanded, setIsSkillsExpanded] = React.useState(false);
  const [isProjectsExpanded, setIsProjectsExpanded] = React.useState(false);

  const skillsByCategory = {
    engineering: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'GraphQL', 'Docker', 'AWS', 'Tailwind CSS', 'Git'],
    security: ['Metasploit', 'Burp Suite', 'Wireshark', 'Nmap', 'OWASP ZAP', 'Kali Linux', 'Snort', 'John the Ripper', 'Hashcat', 'Nessus', 'Splunk', 'Security+'],
  };

  const projectsByCategory = {
    engineering: [
      {
        id: 1,
        title: 'Quantum Fleet Manager',
        technologies: ['Python', 'TensorFlow', 'Google Maps API'],
        image: 'https://img.freepik.com/free-vector/asian-hr-manager-welcomes-new-employee_3446-645.jpg?t=st=1774998207~exp=1775001807~hmac=33427dabd3612bd6b1437f1d19797e523c0fbf0fa0eae4f2718dc3c892553f71',
        description: 'An AI logistics platform that improves route accuracy, predicts delays, and reduces fleet operating costs by adapting to live traffic data.',
        link: 'https://github.com/user/quantum-fleet'
      },
      {
        id: 2,
        title: 'EcoTrack Mobile',
        technologies: ['React Native', 'Firebase', 'Node.js'],
        image: 'https://img.freepik.com/free-vector/male-programmer-working-computer-office-wall-with-hanging-reminder-stickers-developer-creating-new-software-interface-coding-programming-system-administrator-designer-character_575670-1159.jpg?t=st=1774998525~exp=1775002125~hmac=8c0f0149fdcd3da9d18d672ca530516c0379f60ae9cf00b7405cc457ae84d52ek.jpg',
        description: 'A mobile sustainability app that tracks carbon impact and delivers personalized insights to help users lower emissions and make smarter choices.',
        link: 'https://ecotrack.io/demo'
      },
      {
        id: 3,
        title: 'SecureVault DEX',
        technologies: ['Solidity', 'Web3.js', 'Ethereum'],
        image: 'https://img.freepik.com/free-vector/intellectual-property-concept-with-policeman_52683-49062.jpg?t=st=1774998614~exp=1775002214~hmac=c7e77cbdd423906a32008366b54e1de496ef7d81d0b327c78e32048b30e7d349',
        description: 'A decentralized exchange optimized for secure token swaps, low fees, and automated market-making for niche digital assets.',
        link: 'https://securevault.crypto'
      }
    ],
    security: [
      {
        id: 4,
        title: 'Penetration Testing Framework',
        technologies: ['Python', 'Bash', 'Metasploit', 'Nmap'],
        image: 'https://img.freepik.com/free-vector/data-protection-concept-illustration_114360-7876.jpg?t=st=1775001000~exp=1775004600~hmac=abc123',
        description: 'Custom automation framework for vulnerability assessment and penetration testing',
        link: 'https://github.com/user/pentest-framework'
      },
      {
        id: 5,
        title: 'Security Audit Platform',
        technologies: ['OWASP ZAP', 'Burp Suite', 'Python', 'Docker'],
        image: 'https://img.freepik.com/free-vector/cyber-security-concept_78626-87699.jpg?t=st=1775001100~exp=1775004700~hmac=def456',
        description: 'Automated security scanning and compliance checking for web applications',
        link: 'https://github.com/user/security-audit'
      },
      {
        id: 6,
        title: 'Intrusion Detection System',
        technologies: ['Snort', 'Wireshark', 'Splunk', 'ELK Stack'],
        image: 'https://img.freepik.com/free-vector/network-security-concept_74855-14209.jpg?t=st=1775001200~exp=1775004800~hmac=ghi789',
        description: 'Network monitoring solution with real-time threat detection and alerting',
        link: 'https://github.com/user/ids-system'
      }
    ]
  };

  const allSkills = skillsByCategory[selectedTab];
  const initialSkillsDisplay = 8;
  const displayedSkills = isSkillsExpanded ? allSkills : allSkills.slice(0, initialSkillsDisplay);

  const categoryProjects = projectsByCategory[selectedTab];
  const initialProjectsDisplay = 3;
  const displayedProjects = isProjectsExpanded ? categoryProjects : categoryProjects.slice(0, initialProjectsDisplay);

  return (
    <section id='projects' className='py-20'>
      <SectionTitle title='Featured Projects' />

      <div className='mx-auto flex max-w-4xl flex-col items-center gap-6 text-center'>
        <div className='rounded-full border border-white/10 bg-[#0f1b33]/80 px-6 py-3 text-sm text-slate-300 shadow-[0_20px_60px_rgba(10,25,47,0.1)]'>
          <button
            onClick={() => {
              setSelectedTab('engineering');
              setIsSkillsExpanded(false);
              setIsProjectsExpanded(false);
            }}
            className={`mr-3 rounded-full px-5 py-2 transition ${
              selectedTab === 'engineering'
                ? 'bg-gradient-to-r from-sky-500 to-violet-500 text-white shadow-lg shadow-sky-500/20'
                : 'border border-white/10 text-slate-300 hover:border-tertiary hover:text-tertiary'
            }`}
          >
            Product-led engineering
          </button>
          <button
            onClick={() => {
              setSelectedTab('security');
              setIsSkillsExpanded(false);
              setIsProjectsExpanded(false);
            }}
            className={`rounded-full px-5 py-2 transition ${
              selectedTab === 'security'
                ? 'bg-gradient-to-r from-sky-500 to-violet-500 text-white shadow-lg shadow-sky-500/20'
                : 'border border-white/10 text-slate-300 hover:border-tertiary hover:text-tertiary'
            }`}
          >
            Security-first systems
          </button>
        </div>

        <div className='flex flex-wrap justify-center gap-3'>
          {displayedSkills.map((tool) => (
            <span key={tool} className='skill-pill rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:border-tertiary hover:text-tertiary'>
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
                <a href={project.link} target='_blank' rel='noreferrer' className='rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-tertiary hover:text-tertiary'>Case study</a>
                <a href={project.link} target='_blank' rel='noreferrer' className='rounded-full bg-tertiary px-4 py-2 text-sm font-medium text-white transition hover:bg-tertiary/90'>Live demo</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!isProjectsExpanded && categoryProjects.length > initialProjectsDisplay && (
        <div className='mt-10 flex justify-center'>
          <button
            onClick={() => setIsProjectsExpanded(true)}
            className='rounded-full border border-tertiary/50 bg-tertiary/10 px-8 py-3 text-sm font-medium text-tertiary transition hover:border-tertiary hover:bg-tertiary/20'
          >
            View {categoryProjects.length - initialProjectsDisplay} More Project{categoryProjects.length - initialProjectsDisplay > 1 ? 's' : ''}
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
