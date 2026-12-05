// Tech stack shown in the "Tech stack" section. Layers read top to bottom, like an app:
// what the user sees, the server behind it, where data lives, and the tools around it.
// `logo` is a file in public/logos; `color` is the brand colour used for the highlight.
export const stackLayers = [
  {
    id: 'frontend',
    name: 'Frontend',
    line: 'What people see and touch.',
    tech: [
      { name: 'React.js', logo: 'react', color: '#61dafb', note: 'Component-driven UI for single-page apps, like this portfolio.' },
      { name: 'JavaScript', logo: 'javascript', color: '#f7df1e', note: 'Interactive, asynchronous interfaces in the browser.' },
      { name: 'HTML5', logo: 'html5', color: '#e34f26', note: 'Semantic, accessible page structure.' },
      { name: 'CSS3', logo: 'css3', color: '#1572b6', note: 'Responsive layouts, variables and custom design systems.' }
    ]
  },
  {
    id: 'backend',
    name: 'Backend',
    line: 'The logic and APIs behind the screen.',
    tech: [
      { name: 'Java', logo: 'java', color: '#f89820', note: 'Object-oriented backend development and algorithm practice.' },
      { name: 'Node.js', logo: 'nodejs', color: '#68a063', note: 'Server-side REST APIs, used with Express in Dayflow.' },
      { name: 'Flask', logo: 'flask', color: '#8a8f98', note: 'Python REST API behind DeforestNet (37 endpoints).' },
      { name: 'REST APIs', logo: 'rest', color: '#a855f7', note: 'Designing and consuming clean, predictable endpoints.' }
    ]
  },
  {
    id: 'data',
    name: 'Data',
    line: 'Where information is stored.',
    tech: [
      { name: 'MySQL', logo: 'mysql', color: '#00758f', note: 'Relational schemas for structured, persistent data.' },
      { name: 'SQLite', logo: 'sqlite', color: '#3b82c4', note: 'Lightweight storage for alerts in DeforestNet.' }
    ]
  },
  {
    id: 'ai',
    name: 'AI and testing',
    line: 'Smarter features, and proof they work.',
    tech: [
      { name: 'Python', logo: 'python', color: '#3776ab', note: 'Scripting, prototyping and machine learning work.' },
      { name: 'PyTorch', logo: 'pytorch', color: '#ee4c2c', note: 'Trained the U-Net segmentation model in DeforestNet.' },
      { name: 'Selenium', logo: 'selenium', color: '#43b02a', note: 'Test automation to keep web apps reliable.' }
    ]
  },
  {
    id: 'tools',
    name: 'Tools',
    line: 'How the work gets done.',
    tech: [
      { name: 'Git', logo: 'git', color: '#f05032', note: 'Version control for every project.' },
      { name: 'GitHub', logo: 'github', color: '#24292f', note: 'Code hosting, pull requests and collaboration.' },
      { name: 'VS Code', logo: 'vscode', color: '#007acc', note: 'Day-to-day editor.' },
      { name: 'Maven', logo: 'maven', color: '#c71a36', note: 'Build and dependency management for Java.' },
      { name: 'Postman', logo: 'postman', color: '#ff6c37', note: 'Testing, debugging and documenting APIs.' }
    ]
  }
];
