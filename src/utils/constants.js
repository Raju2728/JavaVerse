/**
 * constants.js
 * App-wide constants for JavaVerse.
 */

export const APP_NAME = 'JavaVerse';
export const APP_TAGLINE = 'Master Java Programming From Beginner to Advanced';

export const STORAGE_KEYS = {
  COMPLETED_TOPICS: 'javaverse_completed_topics',
  IN_PROGRESS_TOPICS: 'javaverse_in_progress_topics',
  BOOKMARKS: 'javaverse_bookmarks',
  RECENT_TOPICS: 'javaverse_recent_topics',
  QUIZ_SCORES: 'javaverse_quiz_scores',
  SIDEBAR_OPEN: 'javaverse_sidebar_open',
  SEARCH_HISTORY: 'javaverse_search_history',
  PLAYGROUND_CODE: 'javaverse_playground_code',
};

export const PISTON_API_URL = 'https://emkc.org/api/v2/piston';
export const JUDGE0_API_URL = 'https://ce.judge0.com';

export const NAV_LINKS = [
  { path: '/', label: 'Home', icon: 'Home' },
  { path: '/learn/1/1', label: 'Learn', icon: 'BookOpen' },
  { path: '/playground', label: 'Playground', icon: 'Code2' },
  { path: '/projects', label: 'Projects', icon: 'FolderGit2' },
  { path: '/interview', label: 'Interview', icon: 'MessageSquare' },
  { path: '/progress', label: 'Progress', icon: 'BarChart3' },
];

export const STATS = [
  { label: 'Topics', value: 100, suffix: '+', icon: '📚' },
  { label: 'Examples', value: 500, suffix: '+', icon: '💻' },
  { label: 'Practice Programs', value: 300, suffix: '+', icon: '🎯' },
  { label: 'Real World Projects', value: 50, suffix: '+', icon: '🚀' },
];

export const FEATURES = [
  {
    icon: '🎓',
    title: 'Interactive Learning',
    description: 'Step-by-step lessons with visual explanations, dry runs, and line-by-line code walkthroughs.',
  },
  {
    icon: '🎮',
    title: 'Java Playground',
    description: 'Write, compile and run Java code directly in your browser with our integrated Monaco editor.',
  },
  {
    icon: '🌍',
    title: 'Real-World Analogies',
    description: 'Every concept explained with relatable real-life examples. OOP = Building apartments!',
  },
  {
    icon: '🗣️',
    title: 'Bilingual (English + Thanglish)',
    description: 'Learn in English and fun Thanglish explanations that make complex concepts crystal clear.',
  },
  {
    icon: '🏗️',
    title: 'Project-Based Learning',
    description: 'Build ATM, Banking, Library, and Student Management systems from scratch.',
  },
  {
    icon: '💼',
    title: 'Interview Preparation',
    description: '200+ curated interview questions covering HR, technical, coding, and output-based questions.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Arun Kumar',
    role: 'CS Student, Anna University',
    text: 'The Thanglish analogies made OOP concepts so easy to understand. I never thought Java could be this fun!',
    avatar: '👨‍🎓',
  },
  {
    name: 'Priya Sharma',
    role: 'BCA Student, SRM University',
    text: 'The playground feature is amazing. I can practice Java code without installing anything on my laptop.',
    avatar: '👩‍💻',
  },
  {
    name: 'Mohammed Irfan',
    role: 'Final Year MCA',
    text: 'Interview section helped me crack my TCS Digital interview. The output questions were exactly what they asked!',
    avatar: '👨‍💼',
  },
  {
    name: 'Kavitha Rajan',
    role: 'Self-taught Developer',
    text: 'Best free Java platform I\'ve found. The real-life analogies and bilingual content are game changers.',
    avatar: '👩‍🎓',
  },
];

export const FAQS = [
  {
    question: 'Is JavaVerse completely free?',
    answer: 'Yes! JavaVerse is 100% free and always will be. No hidden charges, no premium walls. All content, playground, quizzes, and interview questions are freely accessible.',
  },
  {
    question: 'Do I need to install Java to use the playground?',
    answer: 'No! Our integrated playground compiles and runs Java code in the cloud. You can write, compile, and execute Java programs directly in your browser without any local setup.',
  },
  {
    question: 'What is Thanglish and why is it used here?',
    answer: 'Thanglish is a mix of Tamil and English. We use it to explain complex programming concepts in a fun, conversational way that feels like a friend teaching you. It makes learning much more relatable for Tamil-speaking students.',
  },
  {
    question: 'Is this suitable for complete beginners?',
    answer: 'Absolutely! JavaVerse starts from the very basics — what Java is, how to install it, and your first Hello World program. Every concept builds on the previous one with clear explanations and analogies.',
  },
  {
    question: 'How is this different from other Java tutorials?',
    answer: 'JavaVerse combines structured learning with real-world analogies, bilingual explanations, interactive quizzes, a built-in code playground, dry runs, memory diagrams, and interview preparation — all in one beautiful platform.',
  },
  {
    question: 'Can I track my learning progress?',
    answer: 'Yes! JavaVerse tracks your progress across all modules. You can see completion percentages, bookmark topics for later, and your quiz scores are saved locally.',
  },
];
