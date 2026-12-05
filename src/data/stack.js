// Tech stack shown in the "Tech stack" section. Layers read top to bottom, like an app:
// what the user sees, the server behind it, where data lives, and the tools around it.
// `mark` is the short text shown in the badge; `color` is the technology's brand colour.
export const stackLayers = [
  {
    id: 'frontend',
    name: 'Frontend',
    line: 'What people see and touch.',
    tech: [
      { name: 'React.js', mark: 'Re', color: '#61dafb', note: 'Component-driven UI for single-page apps, like this portfolio.' },
      { name: 'JavaScript', mark: 'JS', color: '#f7df1e', note: 'Interactive, asynchronous interfaces in the browser.' },
      { name: 'HTML5', mark: 'H5', color: '#e34f26', note: 'Semantic, accessible page structure.' },
      { name: 'CSS3', mark: 'CS', color: '#1572b6', note: 'Responsive layouts, variables and custom design systems.' }
    ]
  },
  {
    id: 'backend',
    name: 'Backend',
    line: 'The logic and APIs behind the screen.',
    tech: [
      { name: 'Java', mark: 'Jv', color: '#f89820', note: 'Object-oriented backend development and algorithm practice.' },
      { name: 'Node.js', mark: 'No', color: '#68a063', note: 'Server-side REST APIs, used with Express in Dayflow.' },
      { name: 'Flask', mark: 'Fl', color: '#8a8f98', note: 'Python REST API behind DeforestNet (37 endpoints).' },
      { name: 'REST APIs', mark: 'API', color: '#a855f7', note: 'Designing and consuming clean, predictable endpoints.' }
    ]
  },
  {
    id: 'data',
    name: 'Data',
    line: 'Where information is stored.',
    tech: [
      { name: 'MySQL', mark: 'My', color: '#00758f', note: 'Relational schemas for structured, persistent data.' },
      { name: 'SQLite', mark: 'SQ', color: '#3b82c4', note: 'Lightweight storage for alerts in DeforestNet.' }
    ]
  },
  {
    id: 'ai',
    name: 'AI and testing',
    line: 'Smarter features, and proof they work.',
    tech: [
      { name: 'Python', mark: 'Py', color: '#3776ab', note: 'Scripting, prototyping and machine learning work.' },
      { name: 'PyTorch', mark: 'Pt', color: '#ee4c2c', note: 'Trained the U-Net segmentation model in DeforestNet.' },
      { name: 'Selenium', mark: 'Se', color: '#43b02a', note: 'Test automation to keep web apps reliable.' }
    ]
  },
  {
    id: 'tools',
    name: 'Tools',
    line: 'How the work gets done.',
    tech: [
      { name: 'Git', mark: 'Gi', color: '#f05032', note: 'Version control for every project.' },
      { name: 'GitHub', mark: 'GH', color: '#24292f', note: 'Code hosting, pull requests and collaboration.' },
      { name: 'VS Code', mark: 'VS', color: '#007acc', note: 'Day-to-day editor.' },
      { name: 'Maven', mark: 'Mv', color: '#c71a36', note: 'Build and dependency management for Java.' },
      { name: 'Postman', mark: 'Pm', color: '#ff6c37', note: 'Testing, debugging and documenting APIs.' }
    ]
  }
];
