
import { User, Post, Story } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  username: 'joao_pv',
  name: 'João Pedro Vano',
  email: 'joao@jpvano.com',
  bio: 'Desenvolvedor Senior & Criador da JPVano 🚀',
  avatar: 'https://picsum.photos/seed/jp/400',
  country: 'Brasil',
  followers: ['u2', 'u3', 'u4', 'u5'],
  following: ['u2', 'u3'],
  isProfessional: true,
  createdAt: new Date().toISOString()
};

export const MOCK_USERS: User[] = [
  { id: 'u2', username: 'marina_dev', name: 'Marina Silva', email: 'marina@tech.com', bio: 'Android Enthusiast 🤖', avatar: 'https://picsum.photos/seed/u2/400', country: 'Brasil', followers: [], following: [], isProfessional: true, createdAt: new Date().toISOString() },
  { id: 'u3', username: 'alex_architecture', name: 'Alex Thompson', email: 'alex@design.com', bio: 'Clean Code is my religion.', avatar: 'https://picsum.photos/seed/u3/400', country: 'EUA', followers: [], following: [], isProfessional: true, createdAt: new Date().toISOString() },
  { id: 'u4', username: 'lisboa_vibe', name: 'Tiago PT', email: 'tiago@portugal.com', bio: 'Explorando o melhor de Portugal 🇵🇹', avatar: 'https://picsum.photos/seed/u4/400', country: 'Portugal', followers: [], following: [], isProfessional: false, createdAt: new Date().toISOString() },
  { id: 'u5', username: 'global_news', name: 'World Tech News', email: 'news@global.com', bio: 'As últimas da tecnologia mundial.', avatar: 'https://picsum.photos/seed/u5/400', country: 'Global', followers: [], following: [], isProfessional: true, createdAt: new Date().toISOString() }
];

export const MOCK_STORIES: Story[] = [
  { id: 's1', userId: 'u1', username: 'Seu Story', userAvatar: CURRENT_USER.avatar, mediaUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400&h=800', isRead: false },
  { id: 's2', userId: 'u2', username: 'marina_dev', userAvatar: 'https://picsum.photos/seed/u2/400', mediaUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400&h=800', isRead: false },
  { id: 's3', userId: 'u3', username: 'alex_arch', userAvatar: 'https://picsum.photos/seed/u3/400', mediaUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=400&h=800', isRead: true },
  { id: 's4', userId: 'u4', username: 'tiago_pt', userAvatar: 'https://picsum.photos/seed/u4/400', mediaUrl: 'https://images.unsplash.com/photo-1555109307-f7d9da25c244?auto=format&fit=crop&q=80&w=400&h=800', isRead: false },
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1', userId: 'u2', username: 'marina_dev', userAvatar: 'https://picsum.photos/seed/u2/400',
    media: [{ url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop', type: 'image' }],
    caption: 'Dominando o Jetpack Compose! A arquitetura Android nunca foi tão divertida. #AndroidDev #JetpackCompose #JPVano',
    likes: ['u1', 'u3'], comments: [], country: 'Brasil', tags: ['#AndroidDev', '#JetpackCompose'], createdAt: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: 'p2', userId: 'u3', username: 'alex_architecture', userAvatar: 'https://picsum.photos/seed/u3/400',
    media: [{ url: 'https://images.unsplash.com/photo-1484417856246-447f36911883?q=80&w=1000&auto=format&fit=crop', type: 'image' }],
    caption: 'Why Clean Architecture matters in 2024. Scaling apps to millions of users is about organization, not just code.',
    likes: ['u1', 'u2', 'u4'], comments: [], country: 'EUA', tags: ['#Architecture', '#CleanCode'], createdAt: new Date(Date.now() - 7200000).toISOString()
  },
  {
    id: 'p3', userId: 'u5', username: 'global_news', userAvatar: 'https://picsum.photos/seed/u5/400',
    media: [{ url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop', type: 'image' }],
    caption: 'BREAKING: New AI models are reshaping how we build social networks. The future is personal and high-performance.',
    likes: ['u1', 'u2', 'u3', 'u4'], comments: [], country: 'Global', tags: ['#AI', '#Future'], isPromoted: true, createdAt: new Date(Date.now() - 10000).toISOString()
  },
  {
    id: 'r1', userId: 'u2', username: 'marina_dev', userAvatar: 'https://picsum.photos/seed/u2/400',
    media: [{ url: 'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-on-laptop-screen-1725-large.mp4', type: 'video' }],
    caption: 'Morning routine of a developer in Brazil ☕️💻 #DevLife',
    likes: ['u1'], comments: [], country: 'Brasil', tags: ['#DevLife'], isReel: true, musicTitle: 'Vano Beats Vol 1', createdAt: new Date().toISOString()
  }
];
