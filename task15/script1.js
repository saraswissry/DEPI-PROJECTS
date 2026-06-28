
class Engine {
    static #count = 0; 
  
    constructor() {
      Engine.#count++;
    }
  
    static getCount() {
      return Engine.#count;
    }
  
   
    move() {
      console.log("Moving");
    }
  }
  
  
  class Car extends Engine {
    #ownerName; 
  
    constructor(ownerName, brandName, productionYear) {
      super();  // ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor

      this.#ownerName = ownerName;
      this.brandName = brandName;
      this.productionYear = productionYear;
    }
  
    
    getOwnerName() {
      return this.#ownerName;
    }
  
    
    setOwnerName(ownerName) {
      this.#ownerName = ownerName;
    }
  
    
    move() {
      console.log(`Car Owner: ${this.#ownerName}, Brand: ${this.brandName}, Production Year: ${this.productionYear}, Status: moving`);
    }
  }
  
  
  const car1 = new Car("ahmed", "Nissan", 2024);
  const car2 = new Car("mona", "Audi", 2020);
  
  car1.move();
  car2.move(); 
  
  console.log(`Total Engine instances: ${Engine.getCount()}`); 
  