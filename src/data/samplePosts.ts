import type { Post } from '../services/postsService'

export const samplePosts: Post[] = [
  {
    id: 'sample-bts-global-fandom',
    title: 'How BTS Turned Fandom Into a Global Creative Community',
    content:
      'BTS is more than a record-breaking pop group. Their rise shows how music, storytelling, translation, social media, and fan creativity can work together across borders. ARMY communities build lyric guides, charity drives, edits, discussion threads, and cultural explainers that help new listeners feel included. That sense of participation is one reason the group feels personal even at global scale.',
    image_url:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80',
    user_id: 'culture-team',
    created_at: '2026-05-18T10:30:00.000Z',
  },
  {
    id: 'sample-climate-cities',
    title: 'Climate Change Is Reshaping the Way Cities Think About Daily Life',
    content:
      'Climate action is no longer only about distant targets. Cities are redesigning streets for shade, improving public transport, protecting wetlands, and preparing for heat waves. The most effective plans connect science with everyday needs: cleaner air, safer housing, reliable water, and public spaces that help people stay healthy during extreme weather.',
    image_url:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    user_id: 'earth-desk',
    created_at: '2026-05-16T08:15:00.000Z',
  },
  {
    id: 'sample-psychology-habits',
    title: 'The Psychology of Tiny Habits and Why Small Wins Matter',
    content:
      'Big goals often fail because they depend on motivation staying high. Tiny habits work differently. They lower friction, attach new behavior to existing routines, and reward progress quickly. Over time, small actions build identity: a person who reads two pages daily starts to see themselves as a reader, and that shift makes consistency easier.',
    image_url:
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80',
    user_id: 'mind-notes',
    created_at: '2026-05-14T13:45:00.000Z',
  },
  {
    id: 'sample-ai-learning',
    title: 'AI Tools Are Changing How Students Learn, Not Just What They Submit',
    content:
      'The best use of AI in education is not replacing effort. It is making feedback faster, helping students test ideas, and turning blank-page anxiety into a conversation. Used thoughtfully, AI can support planning, revision, and explanation while still keeping the student responsible for judgment and original thinking.',
    image_url:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    user_id: 'tech-lab',
    created_at: '2026-05-12T11:20:00.000Z',
  },
  {
    id: 'sample-wellness-digital-rest',
    title: 'Digital Rest Is Becoming a New Kind of Self-Care',
    content:
      'Rest is not only sleep. For many people, it now includes quiet time away from constant alerts, short-form content, and comparison loops. Digital rest can be as simple as a phone-free walk, a no-notification study block, or one evening where entertainment is chosen slowly instead of endlessly scrolled.',
    image_url:
      'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1200&q=80',
    user_id: 'wellbeing-journal',
    created_at: '2026-05-10T16:05:00.000Z',
  },
  {
    id: 'sample-space-curiosity',
    title: 'Why Space Exploration Still Captures Human Imagination',
    content:
      'Space stories combine science with wonder. Missions to the Moon, Mars, and distant asteroids remind us that curiosity can become engineering, and engineering can become shared human memory. Even when discoveries are technical, their emotional power is simple: they make the universe feel a little more knowable.',
    image_url:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=80',
    user_id: 'science-room',
    created_at: '2026-05-08T09:10:00.000Z',
  },
]

const starterPostReplacements = new Map(
  [
    ['Welcome to Your Blog Platform 🚀', samplePosts[0]],
    ['Building with Supabase + React', samplePosts[1]],
    ['Responsive Design Matters', samplePosts[2]],
  ].map(([title, post]) => [title, post as Post]),
)

export function enhanceStarterPost(post: Post) {
  const replacement = starterPostReplacements.get(post.title)

  if (!replacement) return post

  return {
    ...post,
    title: replacement.title,
    content: replacement.content,
    image_url: replacement.image_url,
  }
}

export function findSamplePost(id: string) {
  return samplePosts.find((post) => post.id === id) ?? null
}
