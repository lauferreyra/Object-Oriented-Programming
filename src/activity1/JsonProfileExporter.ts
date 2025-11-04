import { IProfileExporter } from './IProfileExporter';
import { UserProfile } from './UserProfile';

export class JsonProfileExporter implements IProfileExporter {
  export(profile: UserProfile): void {
    const json = JSON.stringify({
       username: profile.getUsername(),
      email: profile.getEmail(),
    });
    console.log('JSON Export:');
    console.log(json);
  }
}
