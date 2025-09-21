export interface Profile {
  id: number;
  name: string;
  age: number;
  location: string;
  occupation: string;
  image: string; 
  images: string[]; 
  about: string;
  height?: string; 
  religion?: string;
  education?: string; 
  familyDetails?: {
    father: string;
    mother: string;
    siblings: string;
  };
  lifestyle?: {
    diet: string;
    hobbies: string;
  };
}

export interface SwipeAction {
  profileId: number;
  action: 'interested' | 'not_interested' | 'shortlisted';
}
