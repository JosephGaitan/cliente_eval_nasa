export interface ApodResponse {
  date: string;
  explanation: string;
  hdurl?: string;
  media_type: 'image' | 'video';
  service_version: string;
  title: string;
  url: string;
  copyright?: string;
  thumbnail_url?: string;
}

export interface ApodParams {
  date?: string;
  start_date?: string;
  end_date?: string;
  count?: number;
  thumbs?: boolean;
}

export interface Comment {
  id: string;
  apodDate: string; // The date of the APOD image this comment belongs to
  username: string;
  description: string;
  rating: number; // 1-5 stars
  timestamp: number;
}
