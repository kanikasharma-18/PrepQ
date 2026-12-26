/**
 * PrepQ Dashboard — Mock Data
 *
 * All values here are static placeholders.
 * Replace with API responses when the backend is ready.
 */

export const user = {
  name: 'Kanika',
  initials: 'K',
}

export const currentGoal = {
  title: 'Google Internship',
  daysRemaining: 126,
  progressPercent: 72,
  biggestGap: 'DSA',
}

export const initialGoals = [
  {
    id: 'google-internship',
    name: 'Crack Google Internship',
    status: 'active',
    targetDate: '2027-05-02',
    targetOutcome: 'Secure a software engineering internship offer.',
    currentLevel: 'Intermediate — comfortable with core data structures.',
    progressPercent: 72,
    progressGap: 'Graph algorithms and timed interview practice.',
    improvementArea: 'DSA: Graphs',
    additionalNotes: 'Prioritize interview-style practice alongside coursework.',
  },
  {
    id: 'improve-dsa',
    name: 'Improve DSA',
    status: 'active',
    targetDate: '2027-03-01',
    targetOutcome: 'Solve medium-level problems independently and consistently.',
    currentLevel: 'Comfortable with arrays; building confidence with graphs.',
    progressPercent: 48,
    progressGap: 'Dynamic programming and graph traversal.',
    improvementArea: 'Dynamic programming',
    additionalNotes: 'Aim for steady practice across varied problem patterns.',
  },
  {
    id: 'full-stack',
    name: 'Become Full Stack Developer',
    status: 'active',
    targetDate: '2027-06-30',
    targetOutcome: 'Build and deploy a complete full-stack application.',
    currentLevel: 'Confident with React fundamentals; learning backend APIs.',
    progressPercent: 56,
    progressGap: 'Backend integration and production deployment.',
    improvementArea: 'API design',
    additionalNotes: 'Use a personal project to connect frontend and backend skills.',
  },
  {
    id: 'open-source',
    name: 'Become Open Source Contributor',
    status: 'active',
    targetDate: '2027-04-15',
    targetOutcome: 'Make meaningful contributions to an open-source project.',
    currentLevel: 'Can navigate repositories and make small code changes.',
    progressPercent: 34,
    progressGap: 'Finding suitable issues and writing contribution-ready tests.',
    improvementArea: 'Testing and pull request workflow',
    additionalNotes: 'Start with a project whose tools and community are familiar.',
  },
  {
    id: 'custom-portfolio',
    name: 'Custom Goal',
    status: 'completed',
    targetDate: '2026-11-15',
    targetOutcome: 'Publish a portfolio with three polished project case studies.',
    currentLevel: 'Portfolio is published with all three project write-ups.',
    progressPercent: 100,
    progressGap: '',
    improvementArea: 'Completed',
    additionalNotes: 'Finished and published the portfolio.',
  },
]

export const todaysPlan = {
  focus: 'DSA',
  subtitle: "Complete today's DSA target",
  tasks: [
    { id: 1, label: 'Easy \u2014 Arrays', done: true },
    { id: 2, label: 'Medium \u2014 Trees', done: false },
    { id: 3, label: 'Medium \u2014 Graphs', done: false },
  ],
}

export const weeklyStats = [
  {
    id: 'leetcode',
    label: 'LeetCode',
    value: 8,
    total: 10,
    unit: 'Problems this week',
    trend: '+20%',
    trendUp: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 3,
    total: 4,
    unit: 'Commits this week',
    trend: '+12%',
    trendUp: true,
  },
  {
    id: 'consistency',
    label: 'Consistency',
    value: 5,
    total: 7,
    unit: 'Active days',
    trend: '5-day streak',
    trendUp: true,
  },
  {
    id: 'goal',
    label: 'Goal',
    value: 72,
    total: 100,
    unit: 'Overall progress',
    trend: '+6%',
    trendUp: true,
  },
]

export const focusDrift = {
  detected: true,
  activityDrop: 32,
  message:
    'Your DSA activity has decreased by 32% this month while project activity has increased. Your current goal requires stronger DSA progress.',
}

export const aiInsight = {
  text: 'Your overall activity is improving, but Graphs remain your biggest DSA weakness. Focus on Graph problems this week rather than increasing your total problem count.',
}
