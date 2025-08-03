interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

class Car implements Vehicle {
  constructor(public make: string, public model: string, public year: number) {}

  start(): void {
    console.log("Le moteur de la voiture a démarré");
  }
}

const myCar = new Car("Toyota", "Corolla", 2022);
myCar.start();
