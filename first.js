function calculateTotal(price, deliveryFee = 50) {
    return price + deliveryFee;
}

// Example 1: deliveryFee not given (default used)
console.log(calculateTotal(500)); 
// Output: 550

// Example 2: deliveryFee given
console.log(calculateTotal(500, 30)); 
// Output: 530
