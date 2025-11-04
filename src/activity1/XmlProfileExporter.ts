import { IProfileExporter } from './IProfileExporter';
import { UserProfile } from './UserProfile';

export class XmlProfileExporter implements IProfileExporter {
  export(profile: UserProfile): void {
    const xml = `<User><Username>${profile.getUsername()}</Username><Email>${profile.getEmail()}</Email></User>`;
    console.log('XML Export:');
    console.log(xml);
  }
}
