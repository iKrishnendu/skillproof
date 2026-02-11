export interface ProjectData {
  id?: string;
  name: string;
  description?: string;
  githubUrl: string;
  techStack: string[];
  apiList: string;
  explanation: string;
  liveUrl?: string;
  docUrl?: string;
  order?: number;
  isPublished?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
