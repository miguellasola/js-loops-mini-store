// Store all neighborhood store products in one array so we do not need separate variables per item.
const inventory = ["Milk", "Bread", "Eggs", "Rice", "Apples", "Coffee"];

// Print a clear header in the console before listing the products.
console.log("Store Inventory:");

// Start at index 0 (the first array element), continue while i is less than inventory.length so it
// adapts automatically when items are added or removed, and increment i by 1 each iteration.
for (let i = 0; i < inventory.length; i++) {
    // Access and display the product name stored at the current index position.
    console.log(inventory[i]);
}