
# Object-Oriented Programming
Este proyecto contiene las tres actividades prácticas de Programación Orientada a Objetos (POO) pedidas en el enunciado.  
Cada una está implementada en TypeScript y organizada en carpetas independientes.

## Instalación
Cloná el repositorio:
```bash
git clone https://github.com/lauferreyra/Object-Oriented-Programming.git
cd Object-Oriented-Programming
 ``` 

## Instalar y ejecutar
```bash
npm install
npm run activity1
npm run activity2
npm run activity3
```

## Evaluación Teórica
Cuando usamos herencia para modelar personajes de un videojuego, la jerarquía de clases se vuelve rápidamente rígida y difícil de mantener. Por ejemplo, si partimos de una clase base Character y creamos subclases como Warrior y Mage, al principio parece funcionar. Pero cuando necesitamos un FlyingWarrior, debemos crear una nueva subclase que repite parte del código de Warrior. Si luego queremos un Warrior que también lance hechizos, tenemos que crear otro tipo como MagicWarrior.

Esto genera lo que se llama explosión de clases, ya que hay que crear una subclase por cada combinación de comportamientos (FlyingMage, MagicWarrior, FlyingMagicWarrior, etc.). Además, como lenguajes como TypeScript o Java no permiten herencia múltiple, no se pueden combinar fácilmente habilidades distintas. El resultado es un sistema poco flexible, repetitivo y difícil de mantener, que viola los principios de reutilización y extensibilidad de la POO.

# Solución por Composición
Para evitar la rigidez y duplicación que genera la herencia, aplicamos el principio de composición sobre herencia. En lugar de crear una subclase distinta por cada combinación posible de habilidades, diseñamos un sistema flexible donde cada objeto Character se compone de objetos de comportamiento independientes.

En este enfoque, la clase Character tiene referencias a interfaces como IAttackBehavior y IMovementBehavior. Clases concretas como SwordAttack, MagicAttack, WalkingMovement y FlyingMovement implementan esas interfaces. Al crear un nuevo personaje, simplemente “inyectamos” los comportamientos deseados en el constructor (por ejemplo, new Character(new SwordAttack(), new FlyingMovement())).

Este diseño elimina la necesidad de múltiples subclases, fomenta la reutilización y permite crear nuevas combinaciones de comportamientos sin modificar el código existente. Al preferir la composición, el sistema se vuelve más extensible, modular y mantenible, ya que cada comportamiento puede evolucionar de forma independiente y reutilizarse entre distintos personajes.