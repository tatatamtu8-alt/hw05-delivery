//delivery.js calculates the order fee

//rules: free delivery for members, also for orders of 50 gel or more

//data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

//calculation
let deliveryFee = (3 + (0.5 * distanceKm));

//decision
if (isMember === true || orderTotal >= 50) {
    deliveryFee = 0;
}

//result
console.log (`Your delivery fee is ${deliveryFee} gel`)