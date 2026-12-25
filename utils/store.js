const bcrypt = require('bcryptjs');

const now = Date.now();

const resources = [
  {
    id: 'r1',
    title: 'Time Management for University Students',
    category: 'study-skills',
    type: 'article',
    level: 'beginner',
    link: 'https://www.coursera.org/articles/time-management-skills',
    description: 'Practical framework for planning study blocks and reducing procrastination.'
  },
  {
    id: 'r2',
    title: 'Career Roadmap Template',
    category: 'career',
    type: 'template',
    level: 'intermediate',
    link: 'https://roadmap.sh',
    description: 'Use this to build a semester-wise career plan with milestones.'
  },
  {
    id: 'r3',
    title: 'Managing Academic Stress',
    category: 'wellbeing',
    type: 'guide',
    level: 'beginner',
    link: 'https://www.mind.org.uk',
    description: 'Quick coping strategies and when to seek professional support.'
  }
];

const adminEmail = String(process.env.EDUCONNECT_ADMIN_EMAIL || '').trim().toLowerCase();
const adminPassword = process.env.EDUCONNECT_ADMIN_PASSWORD || '';
let initialAdmin = null;

if (adminEmail || adminPassword) {
  if (!adminEmail || adminPassword.length < 12) {
    throw new Error('Set both EDUCONNECT_ADMIN_EMAIL and EDUCONNECT_ADMIN_PASSWORD (at least 12 characters) to bootstrap an administrator.');
  }

  initialAdmin = {
    _id: 'u1',
    name: 'Platform Administrator',
    email: adminEmail,
    passwordHash: bcrypt.hashSync(adminPassword, 10),
    role: 'admin',
    bio: 'Platform administrator',
    imageUrl: ''
  };
}

const db = {
  users: initialAdmin ? [initialAdmin] : [],
  posts: initialAdmin ? [
    {
      _id: 'p1',
      title: 'Welcome to EduConnect Forum',
      description: 'Introduce yourself and share your academic goals for this semester.',
      authorId: initialAdmin._id,
      createdAt: now - 86400000
    }
  ] : [],
  sessions: [],
  resources,
  trackers: {},
  bookmarks: {}
};

function createId(prefix) {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
}

function publicUser(user) {
  if (!user) return null;
  return {
    _id: user._id,
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    bio: user.bio || '',
    imageUrl: user.imageUrl || ''
  };
}

module.exports = {
  db,
  createId,
  publicUser
};
