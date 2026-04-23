export type MeetingStatus = 'completed' | 'processing' | 'failed';

export interface Participant {
  name: string;
  role: string;
  initial: string;
}

export interface TranscriptLine {
  speaker: string;
  timeSec: number;
  text: string;
}

export interface Decision {
  text: string;
  decidedBy?: string;
}

export interface ActionItem {
  text: string;
  assignee: string;
  dueDate: string | null;
  done?: boolean;
}

export interface TopicOutline {
  heading: string;
  points: string[];
}

export interface MeetingMinutes {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  durationMin: number;
  source: 'zoom' | 'teams' | 'meet' | 'upload';
  participants: Participant[];
  summary: string;
  outline: TopicOutline[];
  decisions: Decision[];
  actions: ActionItem[];
  transcript: TranscriptLine[];
  status: MeetingStatus;
  tags: string[];
}
