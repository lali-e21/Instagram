import { User, Post, Story, Activity } from '@/types';

export const mockUsers: User[] = [
  {
    id: '1',
    username: 'alexjohnson',
    fullName: 'Alex Johnson',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    bio: 'Adventure seeker 🌍 | Coffee lover ☕',
    followerCount: 1250,
    followingCount: 890,
    postCount: 42,
    isFollowing: false,
    hasStory: true,
  },
  {
    id: '2',
    username: 'sarawilson',
    fullName: 'Sara Wilson',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
    bio: 'Artist & Designer 🎨',
    followerCount: 3420,
    followingCount: 456,
    postCount: 128,
    isFollowing: true,
    hasStory: true,
  },
  {
    id: '3',
    username: 'mikebrown',
    fullName: 'Mike Brown',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
    bio: 'Photographer 📸 | Travel enthusiast',
    followerCount: 890,
    followingCount: 234,
    postCount: 76,
    isFollowing: false,
    hasStory: false,
  },
];

export const mockPosts: Post[] = [
  {
    id: '1',
    user: mockUsers[0],
    images: ['https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg'],
    caption: 'Beautiful sunset at the beach 🌅 #sunset #beach #peaceful',
    likes: 234,
    isLiked: false,
    commentCount: 18,
    createdAt: new Date('2024-01-15T14:30:00'),
    location: 'Malibu Beach',
  },
  {
    id: '2',
    user: mockUsers[1],
    images: ['https://images.pexels.com/photos/1553962/pexels-photo-1553962.jpeg'],
    caption: 'Working on my latest art piece 🎨 What do you think?',
    likes: 456,
    isLiked: true,
    commentCount: 32,
    createdAt: new Date('2024-01-14T09:15:00'),
  },
  {
    id: '3',
    user: mockUsers[2],
    images: ['https://images.pexels.com/photos/1591057/pexels-photo-1591057.jpeg'],
    caption: 'Morning coffee hits different when you have a view like this ☕',
    likes: 189,
    isLiked: false,
    commentCount: 12,
    createdAt: new Date('2024-01-13T08:45:00'),
    location: 'Downtown Café',
  },
];

export const mockStories: Story[] = [
  {
    id: '1',
    user: mockUsers[0],
    images: ['https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg'],
    createdAt: new Date('2024-01-15T16:00:00'),
    isViewed: false,
  },
  {
    id: '2',
    user: mockUsers[1],
    images: ['https://images.pexels.com/photos/1553962/pexels-photo-1553962.jpeg'],
    createdAt: new Date('2024-01-15T12:30:00'),
    isViewed: true,
  },
];

export const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'like',
    user: mockUsers[1],
    post: mockPosts[0],
    createdAt: new Date('2024-01-15T10:30:00'),
    isRead: false,
  },
  {
    id: '2',
    type: 'follow',
    user: mockUsers[2],
    createdAt: new Date('2024-01-14T15:45:00'),
    isRead: false,
  },
  {
    id: '3',
    type: 'comment',
    user: mockUsers[0],
    post: mockPosts[1],
    text: 'Amazing work! 🔥',
    createdAt: new Date('2024-01-14T11:20:00'),
    isRead: true,
  },
];