export interface IAttackBehavior {
  attack(): void;
}

export class SwordAttack implements IAttackBehavior {
  attack(): void {
    console.log('Ataque con espada');
  }
}

export class MagicAttack implements IAttackBehavior {
  attack(): void {
    console.log('Ataque con hechizo');
  }
}
