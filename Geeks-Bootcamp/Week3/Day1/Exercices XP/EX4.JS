function hotelCost(nights) {
  return nights * 140;
}
function planeRideCost(destination) {
  const cleanDest = destination.trim().toLowerCase();
  if (cleanDest === "london") {
    return 183;
  }
  if (cleanDest === "paris") {
    return 220;
  }
  return 300;
}
function rentalCarCost(days) {
  let cost = days * 40;

  if (days > 10) {
    cost = cost * 0.95; 
  }
  return cost;
}
function askNumber(message) {
  let value;
  while (true) {
    const input = prompt(message);
    if (input !== null && input.trim() !== "") {
      value = Number(input);
      if (!Number.isNaN(value) && value >= 0) {
        return value;
      }
    }
  }
}
function askString(message) {
  while (true) {
    const input = prompt(message);
    if (input !== null && input.trim() !== "" && Number.isNaN(Number(input))) {
      return input.trim();
    }
  }
}
function totalVacationCost() {
  const nights = askNumber("How many nights would you like to stay in the hotel?");
  const destination = askString("What is your destination?");
  const days = askNumber("How many days would you like to rent the car?");
  const hotel = hotelCost(nights);
  const plane = planeRideCost(destination);
  const car = rentalCarCost(days);
  const total = hotel + plane + car;
  console.log(`The car cost: $${car}, the hotel cost: $${hotel}, the plane tickets cost: $${plane}.`);
  return total;
}
console.log("Total vacation cost: $" + totalVacationCost());