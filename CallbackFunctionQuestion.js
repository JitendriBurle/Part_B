function displayCar(){
    console.log("Car details displayed");
}
function displayTruck(){
    console.log("Truck details display");
}
function displayBike(){
    console.log("Bike details display");
}
function vehicleInfo(vehicleCategory, callbackFn){
    console.log("Vehicle Category:", vehicleCategory);
    callbackFn();
}
vehicleInfo("Car", displayCar);
vehicleInfo("Truck", displayTruck);
vehicleInfo("Bike", displayBike);