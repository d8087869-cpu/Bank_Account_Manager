const customers = []

function addCustomer(customer) {
    customers.push(customer);
    console.log("Customer created successfully");
}

function showCustomers(){
    if (customers.length === 0){
        console.log("no customers found");
        return
    }

    const customerList = customers.map(customer => ({
        ID: customer.id,
        Name: customer.fullName,
        Type: customer.accountType,
        Balance: customer.balance,
        Status: customer.isActive ? "Active" : "Closed"
    }));
    console.table(customerList)
}

function findCustomer(id){
    return customers.find(customer => customer.id === id);}


function searchCustomer(searchValue){
    const search = String(searchValue).trim().toLowerCase();

    return customers.find(customer =>
        customer.id === Number(search) ||
        customer.fullName.toLowerCase() === search
    );
}

function getCustomers(){
    return customers;
}

export {addCustomer, showCustomers, findCustomer, searchCustomer, getCustomers};

