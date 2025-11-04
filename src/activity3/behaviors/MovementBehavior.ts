export interface IMovementBehavior {
  move(): void;
}

export class WalkingMovement implements IMovementBehavior {
  move(): void {
    console.log('Camina');
  }
}

export class FlyingMovement implements IMovementBehavior {
  move(): void {
    console.log('Vuela');
  }
}
