import { SwordAttack, MagicAttack } from './behaviors/AttackBehavior';
import { WalkingMovement, FlyingMovement } from './behaviors/MovementBehavior';
import { Character } from './Character';

const flyingWarrior = new Character(new SwordAttack(), new FlyingMovement());
const mage = new Character(new MagicAttack(), new WalkingMovement());

console.log('FlyingWarrior:');
flyingWarrior.executeAttack();
flyingWarrior.executeMove();

console.log('Mage:');
mage.executeAttack();
mage.executeMove();
