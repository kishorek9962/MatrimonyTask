import { Profile } from '../types/Profile';
import profilesData from '../assets/profiles.json';

export class ProfileService {
  private static profiles: Profile[] = profilesData as Profile[];

  static async getAllProfiles(): Promise<Profile[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(this.profiles);
      }, 500);
    });
  }

  static async getProfileById(id: number): Promise<Profile | undefined> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const profile = this.profiles.find(p => p.id === id);
        resolve(profile);
      }, 200);
    });
  }

  static getProfilesSync(): Profile[] {
    return this.profiles;
  }
}
