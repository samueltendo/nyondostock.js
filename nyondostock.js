/**
 * PART A - Variable Declaration & Type Checking
 */

// 1. Variable Declarations 
// const because the name shouldn't change
const storeName = "NYONDO General Hardware LTD"; 
 // let because stock levels change
let minimumStockLevel = 50;
// let because the store opens and closes
let isStoreOpen = true; 
// Declared but not assigned because the manager might change
let currentManagerName; 
// let because it might change from null to an array
let closedDepartments = null; 

/* 3. Explanation of Declarations
  I used const for storeName because it's a fixed business name.
  I used let for others because their values might be updated later.
*/ 

// 2. Type Checking 
console.log("storeName is of type: " + typeof storeName); 
console.log("minimumStockLevel is of type: " + typeof minimumStockLevel);
console.log("isStoreOpen is of type: " + typeof isStoreOpen);
console.log("currentManagerName is of type: " + typeof currentManagerName);
console.log("closedDepartments is of type: " + typeof closedDepartments);

// 4. Supplier Input Cleaning 
// Extra spaces and inconsistent capitalization to test cleaning logic
let supplierInput = "  john HARDWARE  "; 
// Removes whitespace and standardizes capitalization for supplier names.
let cleanSupplierName = supplierInput.trim(); 


cleanSupplierName = cleanSupplierName.charAt(0).toUpperCase() + cleanSupplierName.slice(1).toLowerCase(); 

console.log(`Supplier Name: ${cleanSupplierName}`); 


/**
 * PART B - String Manipulation & Input Validation
 */

// 5. Validation Check 
if (cleanSupplierName.length >= 2 && cleanSupplierName !== "") { 
    console.log("Valid supplier name"); 
} else {
    console.log("Invalid supplier name");
}

// 6. Phone Number Validation 
let phoneNumber = "0700123456"; 
// Test value is a valid Ugandan phone number (starts with 07 and has 10 digits) 
if ((phoneNumber.startsWith("07") && phoneNumber.length == 10) || (phoneNumber.startsWith("256") && phoneNumber.length == 12)) { // [cite: 29, 30, 32]
    console.log("Valid Ugandan phone number"); 
} else {
    console.log("Invalid phone number");
}

// 7. Product Description 
let productDesc = " iron sheets box of 20 ";
let formattedDesc = productDesc.trim().toUpperCase().replace(" ", "-"); 
console.log(formattedDesc); 

// 8. Stock Item Code 
const category = 'ROOFING';
const itemId = 204;
const branchCode = 'KLA';
let stockCode = `NYD-${category}-${branchCode}-${itemId}`; 
console.log(stockCode);


/**
 * PART C - Conditional Logic & Stock Arrays
 */

// 9. Business Rules
let userRole = 'Sales Attendant';
let quantityOrdered = 30;
let sellingPriceUgx = '45000';
let costPriceUgx = 38000;

if (userRole === 'Sales Attendant') { 
    // Rule 1 
    console.log("Error: Unauthorized role."); 
} else if (quantityOrdered < 10) { 
    // Rule 2 
    console.log("Order quantity too low.");
} else if (Number(sellingPriceUgx) <= costPriceUgx) { 
    // Rule 3 
    console.log("Selling price must be higher than cost.");
}

// 10. Logical Expression
let isRule2Valid = quantityOrdered >= 10;
let isRule3Valid = Number(sellingPriceUgx) > costPriceUgx;

if (isRule2Valid && isRule3Valid) { 
    console.log("Stock entry valid"); 
} else {
    console.log("Stock entry invalid");
}

// 11. Arrays 
let hardwareStock = ['Iron Sheets', 'Cement Bags', 'Steel Rods', 'Paint (20L)', 'PVC Pipes']; // [cite: 60]
hardwareStock.push("Binding Wire"); 
hardwareStock.shift(); 

if (hardwareStock.includes("Cement Bags")) { 
    console.log("Cement Bags are in stock.");
}
console.log(hardwareStock, hardwareStock.length); 

let branchStock = ['Nails', 'Bolts'];
let allStock = hardwareStock.concat(branchStock); 


/**
 * PART D - Functions, Objects & Loops
 */

// 12. Function 
function calculateSaleAmount(quantityInUnits, pricePerUnit) {
    if (typeof quantityInUnits !== 'number' || quantityInUnits < 0) { 
        return "Invalid input";
    }
    return quantityInUnits * pricePerUnit; 
}

// 13. Arrow Function
const validateNIN = (nin) => {
    return nin.length === 14 && nin !== ""; 
};

// 14. Switch Statement 
function getUserPermissions(role) {
    switch (role) {
        case 'Store Manager': return "stock_and_pricing"; 
        case 'Sales Attendant': return "sales_and_receipts"; 
        case 'Accounts/Admin': return "full_reports"; 
        default: return "unauthorized"; 
    }
}

// 15. Objects 
function createSaleRecord(itemName, quantity, buyerContact, amountPaid) {
    return {
        receiptId: Math.floor(Math.random() * 9000) + 1000, 
        itemName: itemName,
        quantityInUnits: quantity,
        buyerContact: buyerContact,
        amountPaid: amountPaid,
        saleDate: new Date(),
        isCredit: false
    };
}

let mySale = createSaleRecord("Cement", 5, "0700111222", 150000); 
mySale.branch = "Kampala Main"; 
mySale.isCredit = true; 
mySale["dueDate"] = "2026-05-01"; 
console.log(Object.keys(mySale)); 

// 16. Loops 
let weeklyDeposits = [10000, 20000, 15000, 30000, 25000, 40000, 10000];
let total = 0;
for (let i = 0; i < weeklyDeposits.length; i++) { // [cite: 90]
    total += weeklyDeposits[i];
}
console.log("Total: " + total + " Average: " + (total / 7));

// For...of loop 
let salesArray = [mySale, createSaleRecord("Nails", 2, "077", 5000)];
let creditCount = 0;
for (let sale of salesArray) {
    if (sale.isCredit !== true) continue; 
    creditCount++;
}
console.log("Total credit sales: " + creditCount);


/**
 * PART E - Higher-Order Functions, Sets & Maps
 */

// 17. Map 
let procurementRecords = [
    { id: 1, supplierName: "Huma", itemName: "Screws", quantityInUnits: 100, costInUgx: 50000 },
    { id: 2, supplierName: "Elite", itemName: "Hammer", quantityInUnits: 10, costInUgx: 200000 },
    // ... add more as needed
];

let recordsWithUnitCost = procurementRecords.map(rec => {
    return { ...rec, costPerUnit: rec.costInUgx / rec.quantityInUnits }; 
});

// 18. Filter 
let bulkOrders = procurementRecords.filter(rec => rec.quantityInUnits >= 50); 
console.log(bulkOrders, bulkOrders.length); 

// 19. Reduce 
let totalQty = procurementRecords.reduce((sum, rec) => sum + rec.quantityInUnits, 0); 
let totalCost = procurementRecords.reduce((sum, rec) => sum + rec.costInUgx, 0); 
console.log(`Total Qty: ${totalQty}, Total Cost: ${totalCost}`); 

// 20. Sets & Maps 
function getUniqueSuppliers(records) {
    let suppliers = new Set(records.map(r => r.supplierName)); 
    return Array.from(suppliers);
}

const authorizedRoles = new Set(['Store Manager', 'Accounts/Admin']); 
function canRegisterStock(role) {
    return authorizedRoles.has(role); 
}

const nyondoPriceList = new Map([ 
    ['Nails', 5000],
    ['Hammer', 15000]
]);

function calculateSaleTotal(itemName, qty) {
    if (nyondoPriceList.has(itemName)) {
        return nyondoPriceList.get(itemName) * qty; 
    }
    return "Item not found";
}