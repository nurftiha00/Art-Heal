export type View = 'splash' | 'welcome' | 'auth' | 'home' | 'session' | 'reflection' | 'closing';

export type HomeSection = 'dashboard' | 'sessions' | 'reflections' | 'training' | 'settings' | 'community' | 'certificates';

export interface Artwork {
  id: string;
  name: string;
  dataUrl: string;
  timestamp: number;
  activityType: string;
}

export interface Reflection {
  beforeState: string;
  afterState: string;
  notes: string;
  timestamp: number;
}

export interface Session {
  id: string;
  artwork?: Artwork;
  reflection?: Reflection;
  startTime: number;
}
