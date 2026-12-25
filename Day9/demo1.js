//Object destructing

const p1={
        id:1,
        name:"Abc",
        price:400
}
console.log("P1:",p1)
function demo1()
{
    const {id,name,price}=p1
    console.log("Id:",id,"Name:",name,"Price:",price)
}

//Array Destructing

const arr1=[10,20,30]
const [n1,n2,n3]=arr1
console.log(arr1)