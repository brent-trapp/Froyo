const userOrder = prompt(`Please enter your order, separated by commas.`);

let userOrArr = userOrder.split(", ");

const flavorCounter = {};
function flavorTracker(userOrArr) {
  for (let flavor of userOrArr) {
    if (flavorCounter[flavor]) {
      flavorCounter[flavor]++;
    } else {
      flavorCounter[flavor] = 1;
    }
  }
}

flavorTracker(userOrArr);
console.log("Your Order was:");

for (let flavor in flavorCounter) {
  console.log(`${flavor}: ${flavorCounter[flavor]}`);
}
