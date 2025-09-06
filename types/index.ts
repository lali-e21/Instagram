export interface User {
  id: string;
  username: string;
  fullName: string;
  avatar: string;
  bio?: string;
  website?: string;
  followerCount: number;
  followingCount: number;
  postCount: number;
  isFollowing: boolean;
  hasStory: boolean;
}

export interface Post {
  id: string;
  user: User;
  images: string[];
  caption: string;
  likes: number;
  isLiked: boolean;
  commentCount: number;
  createdAt: Date;
  location?: string;
}

export interface Story {
  id: string;
  user: User;
  images: string[];
  createdAt: Date;
  isViewed: boolean;
}

export interface Comment {
  id: string;
  user: User;
  text: string;
  likes: number;
  isLiked: boolean;
  createdAt: Date;
}

export interface Activity {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention';
  user: User;
  post?: Post;
  text?: string;
  createdAt: Date;
  isRead: boolean;
}