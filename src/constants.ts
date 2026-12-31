export const SITE_NAME = 'How Unique Is Your 2027 Resolution?'
export const SITE_URL = 'https://resolution2027.vercel.app/'
export const VISIT_NAMESPACE = 'resolution2027-thestackroom'
export const VISIT_SESSION_KEY = 'resolution2027-counted'
export const COUNTDOWN_TARGET = new Date(2027, 0, 1, 0, 0, 0, 0).getTime()
export const MAX_RESOLUTION_LENGTH = 120
export const SHARE_CARD_WIDTH = 1080
export const SHARE_CARD_HEIGHT = 1920

export const COLORS = {
  navy: '#14123B',
  yellow: '#FFD23F',
  pink: '#FF4F81',
  white: '#FFFFFF',
  pale: '#FFF9E9',
} as const

export const EXAMPLE_RESOLUTIONS = [
  'Go to the gym 5 times a week',
  'Read 24 books this year',
  'Save more money, yaar',
  'Learn to code and build an app',
] as const

export const LEVELS = [
  { name: 'Ground', note: 'Everyone says this', score: 0 },
  { name: 'Treehouse', note: 'A little different', score: 25 },
  { name: 'Hilltop', note: 'Getting interesting', score: 50 },
  { name: 'Clouds', note: 'Rare air', score: 75 },
  { name: 'Space', note: 'Basically nobody', score: 100 },
] as const

export const SCORE_BANDS = [
  {
    min: 1,
    max: 24,
    titles: ['Gym Crowd Member', 'Classic January Hero', 'Resolution Regular'],
    roasts: [
      'You and roughly 8 million people just made eye contact over a treadmill.',
      'A timeless classic. Somewhere, a planner just opened itself to January.',
      'Your resolution is so popular it already has a group chat.',
    ],
  },
  {
    min: 25,
    max: 49,
    titles: ['Fresh-ish Start', 'The Plot Thickens', 'Ambition With a Twist'],
    roasts: [
      'Not groundbreaking, but at least your resolution brought its own snacks.',
      'A familiar idea wearing a very cute little hat.',
      'You have successfully added one (1) plot twist to January.',
    ],
  },
  {
    min: 50,
    max: 74,
    titles: ['Pretty Rare Bird', 'Plot-Twist Planner', 'Uncommon Energy'],
    roasts: [
      'That is specific enough to make your future self slightly nervous.',
      'Your resolution has main-character energy. Please hydrate accordingly.',
      'A refreshingly original plan. The calendar is intrigued.',
    ],
  },
  {
    min: 75,
    max: 100,
    titles: ['Rare Unicorn', 'Certified Oddball', 'Resolution Rocket Scientist'],
    roasts: [
      'So niche, even your future self needs a quick briefing.',
      'You have left the group chat and entered the stratosphere.',
      'NASA called. They want to know how you got this specific.',
    ],
  },
] as const

export const RESOLUTION_CATEGORIES = [
  { score: 12, terms: ['gym', 'workout', 'exercise', 'fitness', 'work out', 'workout', 'fit hona', 'gym jaana', 'gym jana'] },
  { score: 13, terms: ['weight', 'lose weight', 'diet', 'slim', 'fat loss', 'weight loss', 'wazan', 'patla', 'healthy eating'] },
  { score: 14, terms: ['money', 'save', 'saving', 'budget', 'invest', 'spend less', 'paisa', 'paise', 'bachat', 'kharcha'] },
  { score: 15, terms: ['job', 'career', 'promotion', 'new job', 'work', 'naukri', 'job switch', 'salary', 'business'] },
  { score: 14, terms: ['study', 'grades', 'exam', 'college', 'school', 'padhai', 'marks', 'topper', 'study more'] },
  { score: 16, terms: ['read', 'reading', 'books', 'book', 'novel', 'kitab', 'kitaab', 'read more'] },
  { score: 15, terms: ['sleep', 'early', 'wake up', 'bedtime', 'routine', 'jaldi uthna', 'sona', 'sleep more'] },
  { score: 13, terms: ['phone', 'screen time', 'social media', 'instagram', 'tiktok', 'scroll', 'mobile', 'reels', 'phone kam'] },
  { score: 8, terms: ['smoke', 'smoking', 'cigarette', 'vape', 'quit smoking', 'quit vaping', 'cigarette chhodna'] },
  { score: 23, terms: ['travel', 'trip', 'vacation', 'holiday', 'backpack', 'safar', 'ghoomna', 'explore'] },
  { score: 24, terms: ['code', 'coding', 'programming', 'developer', 'app', 'website', 'javascript', 'python', 'coding seekhna'] },
  { score: 18, terms: ['water', 'drink water', 'hydration', 'paani', 'pani', 'more water'] },
  { score: 17, terms: ['meditate', 'meditation', 'mindful', 'yoga', 'breathing', 'dhyan', 'pranayama'] },
  { score: 18, terms: ['cook', 'cooking', 'meal prep', 'recipe', 'home cooked', 'khana banana', 'ghar ka khana'] },
  { score: 14, terms: ['quit', 'stop', 'bad habit', 'addiction', 'chhodna', 'band karna'] },
  { score: 17, terms: ['run', 'running', 'marathon', 'jog', 'running daily', 'daudna'] },
  { score: 19, terms: ['language', 'learn spanish', 'learn hindi', 'learn french', 'speak', 'new language', 'nayi bhasha'] },
  { score: 18, terms: ['friends', 'family', 'call', 'relationships', 'parents', 'dost', 'rishtedaar', 'family time'] },
  { score: 20, terms: ['organize', 'declutter', 'clean', 'tidy', 'minimalism', 'safai', 'room clean'] },
  { score: 21, terms: ['volunteer', 'charity', 'donate', 'community', 'help people', 'seva', 'daan'] },
  { score: 16, terms: ['journal', 'journaling', 'write', 'writing', 'diary', 'likhna', 'roz likhna'] },
  { score: 20, terms: ['learn', 'course', 'skill', 'practice', 'master', 'seekhna', 'naya skill'] },
  { score: 19, terms: ['less sugar', 'sugar', 'caffeine', 'coffee', 'chai', 'junk food', 'healthy', 'sweets'] },
  { score: 18, terms: ['less stress', 'mental health', 'therapy', 'self care', 'khush', 'happiness', 'self-care'] },
] as const

export const UNUSUAL_WORDS = [
  'accordion', 'aquarium', 'astronaut', 'beekeeping', 'birdwatching', 'bungalow', 'cartography',
  'cheese', 'chess', 'choir', 'clay', 'cloud', 'collect', 'compost', 'constellation', 'crochet',
  'ferment', 'fountain', 'geocache', 'knit', 'kombucha', 'mushroom', 'origami', 'pigeon',
  'pottery', 'puppet', 'sourdough', 'ukulele', 'volcano', 'whittle',
] as const

export const DETAIL_WORDS = [
  'every', 'weekly', 'daily', 'each', 'before', 'after', 'by', 'because', 'without', 'with',
  'specific', 'track', 'finish', 'complete', 'minutes', 'hours', 'pages', 'times', 'per',
] as const

export const EMPTY_MESSAGE = 'Your resolution wandered off. Type it in first!'
export const GIBBERISH_MESSAGE = 'That sounds like a resolution for a very confused robot. Try a real sentence!'
export const SHARE_ERROR_MESSAGE = "We couldn't make your share card. Please try again."
export const RESULT_INTRO = 'YOUR 2027 RESOLUTION IS...'
export const PRIVACY_NOTE = "Scores are just for fun. We don't save your resolution."
