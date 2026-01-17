import { Video, Story, Notification, UserProfile } from './types';

export const CURRENT_USER: UserProfile = {
  id: 'u1',
  username: 'Alex Creator',
  handle: '@alexcreates',
  avatar: 'https://picsum.photos/seed/alex/200/200',
  followers: '12.5K',
  following: '142',
  bio: 'Creating futuristic content for StreamioShort 🚀 | AI Enthusiast',
  coverImage: 'https://picsum.photos/seed/cover/800/300'
};

export const NOTIFICATIONS: Notification[] = [
  { id: 'n1', type: 'like', user: 'Sarah Tech', userAvatar: 'https://picsum.photos/seed/sarah/50/50', text: 'liked your video "AI Future"', time: '2m', read: false, thumbnail: 'https://picsum.photos/seed/tech1/100/100' },
  { id: 'n2', type: 'follow', user: 'Gaming Hub', userAvatar: 'https://picsum.photos/seed/game/50/50', text: 'started following you', time: '1h', read: false },
  { id: 'n3', type: 'comment', user: 'CodeMaster', userAvatar: 'https://picsum.photos/seed/code/50/50', text: 'commented: "This is insane! 🔥"', time: '3h', read: true, thumbnail: 'https://picsum.photos/seed/tech1/100/100' },
  { id: 'n4', type: 'mention', user: 'DesignDaily', userAvatar: 'https://picsum.photos/seed/design/50/50', text: 'mentioned you in a story', time: '1d', read: true },
];

export const INITIAL_VIDEOS: Video[] = [
  // Shorts
  {
    id: 's1',
    title: "Neon City Walkthrough 2077",
    thumbnail: "https://picsum.photos/seed/neon/640/960",
    channelName: "Cyber Life",
    channelAvatar: "https://picsum.photos/seed/avatar1/40/40",
    views: "500K",
    likes: "25K",
    postedAt: "2 hours ago",
    duration: "0:58",
    type: 'short'
  },
  {
    id: 's2',
    title: "Satisfying 3D Renders",
    thumbnail: "https://picsum.photos/seed/3d/640/960",
    channelName: "Render God",
    channelAvatar: "https://picsum.photos/seed/avatar3/40/40",
    views: "2.1M",
    likes: "150K",
    postedAt: "1 day ago",
    duration: "0:30",
    type: 'short'
  },
  {
    id: 's3',
    title: "SpaceX Launch View",
    thumbnail: "https://picsum.photos/seed/space/640/960",
    channelName: "Space Explorer",
    channelAvatar: "https://picsum.photos/seed/avatar4/40/40",
    views: "850K",
    likes: "80K",
    postedAt: "3 weeks ago",
    duration: "0:45",
    type: 'short'
  },
  {
    id: 's4',
    title: "POV: Parkour Roof Jump",
    thumbnail: "https://picsum.photos/seed/parkour/640/960",
    channelName: "Urban Runner",
    channelAvatar: "https://picsum.photos/seed/avatar7/40/40",
    views: "3.2M",
    likes: "400K",
    postedAt: "5 hours ago",
    duration: "0:15",
    type: 'short'
  },

  // Long Videos
  {
    id: 'v1',
    title: "Building a Full Stack App in 10 Minutes - Speedrun",
    thumbnail: "https://picsum.photos/seed/coding/1280/720",
    channelName: "Code Master",
    channelAvatar: "https://picsum.photos/seed/avatar2/40/40",
    views: "125K",
    likes: "12K",
    postedAt: "1 day ago",
    duration: "10:05",
    type: 'video'
  },
  {
    id: 'v2',
    title: "The Future of AI: What to Expect in 2025",
    thumbnail: "https://picsum.photos/seed/ai_future/1280/720",
    channelName: "Tech Visionary",
    channelAvatar: "https://picsum.photos/seed/avatar5/40/40",
    views: "890K",
    likes: "55K",
    postedAt: "3 days ago",
    duration: "18:22",
    type: 'video'
  },
  {
    id: 'v3',
    title: "Cyberpunk 2077 - Ultra Graphics Gameplay 4K",
    thumbnail: "https://picsum.photos/seed/gameplay/1280/720",
    channelName: "Gaming Hub",
    channelAvatar: "https://picsum.photos/seed/avatar6/40/40",
    views: "2.5M",
    likes: "150K",
    postedAt: "1 week ago",
    duration: "45:30",
    type: 'video'
  },
  {
    id: 'v4',
    title: "Lo-Fi Beats to Relax/Study to - 24/7 Live",
    thumbnail: "https://picsum.photos/seed/lofi/1280/720",
    channelName: "Chill Station",
    channelAvatar: "https://picsum.photos/seed/avatar8/40/40",
    views: "12K watching",
    likes: "1.2M",
    postedAt: "LIVE",
    duration: "LIVE",
    type: 'live'
  }
];

export const INITIAL_STORIES: Story[] = [
  { id: 'st1', channelName: 'Tech Pro', channelAvatar: 'https://picsum.photos/seed/avatar1/40/40', imageUrl: 'https://picsum.photos/seed/story1/400/800', time: '1h' },
  { id: 'st2', channelName: 'Foodie', channelAvatar: 'https://picsum.photos/seed/avatar5/40/40', imageUrl: 'https://picsum.photos/seed/story2/400/800', time: '3h' },
  { id: 'st3', channelName: 'IGN', channelAvatar: 'https://picsum.photos/seed/avatar6/40/40', imageUrl: 'https://picsum.photos/seed/story3/400/800', time: '5h' },
];

export const TRENDING_TAGS = ["#AI", "#Cyberpunk", "#Gaming", "#React", "#Future", "#Design"];

export const CATEGORIES = ["All", "Gaming", "Mixes", "Music", "Live", "Computers", "Programming", "Podcasts", "News", "Recently uploaded", "Watched", "New to you"];
