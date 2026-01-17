import React from 'react';

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl?: string; // For demo purposes
  channelName: string;
  channelAvatar: string;
  views: string;
  likes: string;
  postedAt: string;
  duration: string;
  isAiGenerated?: boolean;
  type: 'video' | 'short' | 'live';
  description?: string;
  tags?: string[];
}

export interface Story {
  id: string;
  channelName: string;
  channelAvatar: string;
  imageUrl: string;
  time: string;
  isViewed?: boolean;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention';
  user: string;
  userAvatar: string;
  text: string;
  time: string;
  read: boolean;
  thumbnail?: string; // If related to a video
}

export interface UserProfile {
  id: string;
  username: string;
  handle: string;
  avatar: string;
  followers: string;
  following: string;
  bio: string;
  coverImage: string;
}

export type AppView = 'home' | 'search' | 'upload' | 'notifications' | 'profile' | 'shorts-player' | 'watch' | 'settings' | 'subscriptions' | 'dashboard';

export interface Comment {
  id: string;
  user: string;
  avatar?: string;
  text: string;
  likes: string;
  time: string;
}

export interface SidebarItem {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
}

export type Short = Video;