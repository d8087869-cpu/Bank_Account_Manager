import {getCustomers} from "./customersManager.js"

function showStatistics(){
    const customers = getCustomers()
    
    const totalCustomers = customers.length;

    const activeAccounts = customers.filter(
        customer => customer.isActive
    ).length;

    const totalMoney = customers.reduce(
        (total, customer) => total + customer.balance, 0
    );

    const averageBalance = totalCustomers > 0 
        ? totalMoney / totalCustomers : 0;

    const highestBalance = customers.reduce(
        (highest, customer) =>
            customer.balance > highest ? customer.balance : highest, 0
    );


    console.log("===== SHOW STATISTICS =====");
    console.log(`Total Customers: ${totalCustomers}`);
    console.log(`Active Accounts: ${activeAccounts}`);
    console.log(`Total Money: ${totalMoney}`);
    console.log(`Average Balance: ${averageBalance}`);
    console.log(`Highest Balance: ${highestBalance}`);
    
}

export {showStatistics}