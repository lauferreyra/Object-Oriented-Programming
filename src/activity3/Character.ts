import { IAttackBehavior } from './behaviors/AttackBehavior';
import { IMovementBehavior } from './behaviors/MovementBehavior';

export class Character {
  constructor(
    private attackBehavior: IAttackBehavior,
    private movementBehavior: IMovementBehavior
  ) {}

  executeAttack(): void {
    this.attackBehavior.attack();
  }

  executeMove(): void {
    this.movementBehavior.move();
  }
}
