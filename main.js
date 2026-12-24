import readlineSync from "readline-sync";
import { keyInSelect } from "readline-sync";
import { createCustomer } from "./customer.js";
import { addCustomer, showCustomers, searchCustomer } from "./customersManager.js";
import { deposit, withdraw, closeAccount } from "./bankOperations.js";
import { showStatistics } from "./statistics.js";


function createNewCustomer() {
    const fullName = readlineSync.question("Enter customer name: ").trim();

    const req = ["Regular", "Premium", "Student"]
    const accountType = keyInSelect(req, "Please enter your option: \n")

    const balance = Number(readlineSync.question("Enter balance: "))

    if (!fullName){console.log("Invalid customer details");
        return;}

    if (isNaN(balance) || balance < 0){
        console.log("Invalid balance");
        return;}

    const customer = createCustomer(fullName, accountType, balance);
    addCustomer(customer)
}


function searchCustomerMenu(){
    const searchValue = readlineSync.question("Enter customer ID or name: ");
    const customer = searchCustomer(searchValue)

    if (customer) {
        console.log(customer);
    } else {
        console.log("Customer not found");
    }
}


function showMenu(){
    console.log("\n====== Bank Account Manager =======");

    console.log("1. Create Customer");
    console.log("2. Show Customer");
    console.log("3. Deposit");
    console.log("4. Withdraw");
    console.log("5. Search Customer");
    console.log("6. Close Account");
    console.log("7. Show Statistics");
    console.log("0. Exit");
}

let choice = ""
while (choice !== "0"){
    showMenu();

    choice = readlineSync.question("Choose an option: ")

    switch (choice){
        case "1":
            createNewCustomer();
            break;
        
        case "2":
            showCustomers()
            break;
        
        case "3":{
            const id = Number(readlineSync.question("Customer ID: "))
            const amount = Number(readlineSync.question("Amount: "))
            deposit(id, amount)
            break;}
        
        case "4":{
            const id = Number(readlineSync.question("Customer ID: "))
            const amount = Number(readlineSync.question("Amount: "))            
            withdraw(id, amount)
            break;}

        case "5":
            searchCustomerMenu()
            break;

        case "6":{
            const id = Number(readlineSync.question("Customer ID: "))
            closeAccount(id)
            break}
        
        case "7":
            showStatistics()
            break;

        case "0":
            console.log("Goodbye");
            break

        default:
            console.log("Invalid option");
    }
}