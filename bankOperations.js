import { findCustomer } from "./customersManager.js";

function deposit(customerId, amount){
    const customer = findCustomer(customerId)

    if (!customer || !customer.isActive || amount <=0){
        console.log("deposit failed");
        return;
    }
    customer.balance += amount;
    console.log("Deposit completed successfully");
}


function withdraw(customerId, amount){
    const customer = findCustomer(customerId);
    if (!customer || !customer.isActive || amount <= 0){
        console.log("withdraw failed");
        return;}
    
    if (amount > customer.balance){
        console.log("Withdraw failed: insufficient balance");
        return;}

    customer.balance -= amount;
    console.log("Withdraw completed successfully");
}


function closeAccount(customerId){
    const customer = findCustomer(customerId)

    if (!customer || !customer.isActive){
        console.log("Account not found or already closed");
        return;
    }
    customer.isActive = false;
    console.log("Account closed successfully");
}

export {deposit, withdraw, closeAccount};



