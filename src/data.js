// EDIT HERE: content, destination URLs, and resume path live in one place.
// Never replace empty fields with invented links.
export const profile = {
  name: 'Prajwal',
  github: 'pb1803',
  linkedIn: '', // e.g. https://www.linkedin.com/in/your-handle/
  twitter: '', // e.g. https://x.com/your-handle
  email: '', // e.g. hello@example.com
  resume: '', // Add your PDF at public/resume.pdf, then set '/resume.pdf'
  institution: 'VIT Pune',
  degree: 'Computer Engineering',
  summary: 'I build software across full-stack products, developer tools, systems engineering, and applied AI. I enjoy making complex technology understandable and useful.',
};

export const categories = [
  { id:'web', title:'Web & Full-Stack Apps', icon:'🌐', description:'Interfaces, APIs, real-time products, and data-backed platforms.' },
  { id:'open', title:'Open Source Tools', icon:'⌘', description:'Developer-first tooling and code intelligence.' },
  { id:'games', title:'Games & Creative Tech', icon:'🎮', description:'Interactive environments and playful technical experiences.' },
  { id:'ai', title:'AI & Machine Learning', icon:'✦', description:'Intelligent tooling and locally powered computer vision.' },
  { id:'systems', title:'Systems & DevOps', icon:'⚙', description:'Computer science concepts, performance, and infrastructure.' },
];

export const projects = [
  { title:'Draft Arena', repo:'https://github.com/pb1803/auction-mesh', tags:['React','Real-time','Redis','Backend'], categories:['web','systems'], description:'Real-time sports auction and intelligent squad optimization, combining collaborative bidding, live room state, and team-building workflows.' },
  { title:'Patch Docket', repo:'https://github.com/pb1803/patch-docket', tags:['Static Analysis','AI/ML','Git','Developer Tools'], categories:['open','ai','systems'], description:'Cross-language change impact analysis that helps explain staged code changes, dependencies, risk, and suggested tests.' },
  { title:'Layer One', repo:'https://github.com/pb1803/layer-one', tags:['Browser','Computer Networks','OS','Developer Tools'], categories:['open','systems','web'], description:'A developer-oriented browser with educational network inspection and core computer science explorations.' },
  { title:'Space Sync', repo:'https://github.com/pb1803/space-sync', tags:['3D','Computer Vision','Room Reconstruction'], categories:['games','ai','web'], description:'A local-first room modeling workspace exploring reconstruction from images and video into an editable 3D scene.' },
];

export const hotspots = [
  // Percentage coordinates on the original 2048×1152 illustration.
  // Edit these four values to fine-tune hit targets. The debug overlay is toggled with H.
  { id:'web', x:4.2, y:25.3, w:11.2, h:13.2, label:'Explore web and full-stack projects', kind:'category', value:'web' },
  { id:'open', x:16.3, y:25.6, w:12.0, h:13.0, label:'Explore open source tools', kind:'category', value:'open' },
  { id:'games', x:29.3, y:26.2, w:10.1, h:12.3, label:'Explore games and creative tech', kind:'category', value:'games' },
  { id:'ai', x:4.1, y:39.0, w:11.1, h:12.7, label:'Explore AI and machine learning', kind:'category', value:'ai' },
  { id:'systems', x:29.3, y:38.9, w:10.1, h:12.1, label:'Explore systems and DevOps', kind:'category', value:'systems' },
  { id:'social', x:7.0, y:54.4, w:8.6, h:14.4, label:'View social links', kind:'panel', value:'social' },
  // Small controls above the monitor artwork are independently interactive.
  { id:'social-github', x:8.45, y:59.5, w:1.3, h:2.8, label:'Open GitHub', kind:'outbound', value:'github' },
  { id:'social-linkedin', x:9.9, y:59.5, w:1.35, h:2.8, label:'Open LinkedIn', kind:'outbound', value:'linkedIn' },
  { id:'social-x', x:8.45, y:63.0, w:1.3, h:2.8, label:'Open X', kind:'outbound', value:'twitter' },
  { id:'social-email', x:11.1, y:63.0, w:1.3, h:2.8, label:'Send email', kind:'outbound', value:'email' },
  { id:'about', x:46.4, y:26.0, w:10.5, h:27.0, label:'Read my biography', kind:'panel', value:'about' },
  { id:'github', x:56.7, y:26.0, w:10.1, h:16.8, label:'See live GitHub profile', kind:'panel', value:'github' },
  { id:'education', x:56.7, y:42.6, w:12.0, h:12.0, label:'View education and certifications', kind:'panel', value:'education' },
  { id:'research', x:56.6, y:72.1, w:23.0, h:16.4, label:'View research and publications', kind:'panel', value:'research' },
  { id:'timeline', x:84.7, y:41.2, w:13.7, h:36.1, label:'Explore experience and architecture', kind:'panel', value:'timeline' },
  { id:'tea', x:13.0, y:67.1, w:5.1, h:8.3, label:'Take a tea break', kind:'easter', value:'tea' },
];
