
export type Project = {
  id: string;
  title: string;
  genre: string;
  lastEdited: string;
  imageUrl: string;
  'data-ai-hint': string;
};

export const projects: Project[] = [
  {
    id: '1',
    title: 'The Crimson Cipher',
    genre: 'Thriller',
    lastEdited: '2 days ago',
    imageUrl: 'https://picsum.photos/600/800?random=1',
    'data-ai-hint': 'thriller book'
  },
  {
    id: '2',
    title: 'Echoes of Andromeda',
    genre: 'Sci-Fi',
    lastEdited: '5 days ago',
    imageUrl: 'https://picsum.photos/600/800?random=2',
    'data-ai-hint': 'scifi book'
  },
  {
    id: '3',
    title: 'The Last Wyvern',
    genre: 'Fantasy',
    lastEdited: '1 week ago',
    imageUrl: 'https://picsum.photos/600/800?random=3',
    'data-ai-hint': 'fantasy book'
  },
  {
    id: '4',
    title: 'A Bridge of Whispers',
    genre: 'Romance',
    lastEdited: '2 weeks ago',
    imageUrl: 'https://picsum.photos/600/800?random=4',
    'data-ai-hint': 'romance book'
  },
];
