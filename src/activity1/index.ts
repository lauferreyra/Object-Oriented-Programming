import { UserProfile } from './UserProfile';
import { JsonProfileExporter } from './JsonProfileExporter';
import { XmlProfileExporter } from './XmlProfileExporter';

const user = new UserProfile('Lautaro', 'lautaro_ferreyra@itrsa.com', 'passdeprueba');
user.displayProfile();

const jsonExporter = new JsonProfileExporter();
const xmlExporter = new XmlProfileExporter();

jsonExporter.export(user);
xmlExporter.export(user);
