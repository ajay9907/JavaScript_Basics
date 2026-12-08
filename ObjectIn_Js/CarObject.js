// Create a car object with a method that prints its brand and model.

const car={
    carName:"Fortuner",
    brand:"Toyota",
    Display:function(){
        console.log("Car Name :"+car.carName);
        console.log("Car Brand:"+car.brand);
    }
}
car.Display();