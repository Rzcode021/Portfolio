export interface Project {
  id: string;
  category: string;
  title: string;
  desc: string;
  tags: string[];
  accentColor: string;
  link: string;
}

export interface SkillGroup {
  category: string;
  pills: string[];
}

export interface ContactLink {
  icon: string;
  label: string;
  value: string;
  href: string;
  download?: boolean;
}

export interface DetailRow {
  icon: string;
  label: string;
  value: string;
  accent?: boolean;
}

export interface CPProfile {
  platform: string;
  handle: string;
  rating: string;
  badge: string;
}

export const personalInfo = {
  name: 'Raunak Khan',
  role: '2nd year CSE undergrad',
  location: 'India',
  email: 'khanraunak0021@gmail.com',
};

export const aboutDetails: DetailRow[] = [
  { icon: '👤', label: 'Name', value: 'Raunak Khan' },
  { icon: '🎓', label: 'Degree', value: 'B.Tech CSE · 2nd Year' },
  { icon: '📍', label: 'Location', value: 'India' },
  { icon: '📧', label: 'Email', value: 'khanraunak0021@gmail.com' },
  { icon: '💼', label: 'Status', value: 'Open to Internships', accent: true },
  { icon: '🌐', label: 'Languages', value: 'English · Hindi' },
];

export const skillsData: SkillGroup[] = [
  { category: 'Languages', pills: ['C++', 'Python', 'Java', 'JavaScript', 'C'] },
  { category: 'Web & Frameworks', pills: ['React', 'Node.js', 'Express', 'HTML/CSS', 'REST APIs'] },
  { category: 'Data & Systems', pills: ['MySQL', 'MongoDB', 'Linux', 'Git', 'DSA'] },
  { category: 'CS Concepts', pills: ['OOP', 'DBMS', 'OS', 'CN', 'Algorithms'] },
  { category: 'Competitive Prog', pills: ['Codeforces', 'LeetCode', 'DP', 'Graphs', 'Trees'] },
  { category: 'Tools & Dev', pills: ['VS Code', 'GitHub', 'Postman', 'Docker', 'Figma'] },
];

export const projectsData: Project[] = [
  {
    id: '01',
    category: 'Full Stack',
    title: 'NoteSwap – Global Notes Sharing',
    desc: 'Role-based auth & admin approval workflow for secure note publishing. Built and managed the complete frontend and backend independently.',
    tags: ['Next.js', 'React.js', 'Node.js', 'Express', 'MongoDB'],
    accentColor: '#e8562a',
    link: 'https://note-swap.smarttechbros.com/'
  },
  {
    id: '02',
    category: 'IoT & ML',
    title: 'Smart Climate Monitoring',
    desc: 'Real-time temperature and humidity monitor using IoT sensors with live dashboard. Integrated machine learning for temperature prediction.',
    tags: ['ESP8266', 'IoT', 'Web App', 'ML'],
    accentColor: '#3b7ef8',
    link: 'https://iotproject-elwz.onrender.com/'
  },
  {
    id: '03',
    category: 'AI Application',
    title: 'Ghost Writer – Voice Generator',
    desc: 'AI voice generation app converting scripts into audio output. Integrated Google Gemini API for automated script-to-audio workflow.',
    tags: ['JavaScript', 'Node.js', 'Gemini API', 'AI'],
    accentColor: '#22c987',
    link: '#'
  }
];

export const contactLinks: ContactLink[] = [
  { icon: '✉', label: 'Email', value: 'khanraunak0021@gmail.com', href: 'mailto:khanraunak0021@gmail.com' },
  { icon: '⌥', label: 'GitHub', value: 'github.com/Rzcode021', href: 'https://github.com/Rzcode021' },
  { icon: 'in', label: 'LinkedIn', value: 'linkedin.com/in/raunak-khan', href: 'https://www.linkedin.com/in/raunak-khan' },
  { icon: '↓', label: 'Resume', value: 'Download PDF', href: '/Raunak_Khan_Resume.pdf', download: true }
];
