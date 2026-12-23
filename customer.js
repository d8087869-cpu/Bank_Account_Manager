function createIdGenorator(){
    let nextId = 1;
    return function (){
        const id =nextId;
        nextId++;
        return id;
    }
}
const getNextId = createIdGenorator();

function createCustomer(fullName, accountType, balance){
    return {
        id: getNextId(),
        fullName,
        accountType,
        balance,
        isActive: true
    }
}

export {createCustomer};