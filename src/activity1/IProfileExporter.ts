export interface IProfileExporter {
  export(profile: UserProfile): void;
}
import type { UserProfile } from './UserProfile';
