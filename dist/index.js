"use strict";
class Car {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Le moteur de la voiture a démarré");
    }
}
const myCar = new Car("Toyota", "Corolla", 2022);
myCar.start();
//# sourceMappingURL=index.js.map