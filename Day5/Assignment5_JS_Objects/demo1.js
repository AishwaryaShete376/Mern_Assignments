function Person(name = "", age = 0) {
  this.name = name
  this.age = age
}

function Student(id="",name="",email="",course="",marks="",city="",isActive="")
{

this.id=id,
this.name=name,
this.email=email,
this.course=course,
this.marks=marks,
this.city=city,
this.isActive=isActive
}



const s1=new Student(1,"Rahul Patil","rahul@gmail.com","MERN Stack",85,"Pune",true)
console.log(s1)


const s2=new Student(2,"Priya Sharma","priya@gmail.com","Java",92,"Mumbai",true)
console.log(s2)

const s3=new Student(3,"Amit Deshmukh","amit@gmail.com","Python",68,"Pune",false)
console.log(s3)

const s4=new Student(4,"Sneha Joshi","sneha@gmail.com","MERN Stack",75,"Nashik",true)
console.log(s4)

const s5=new Student(5,"Rohan Shinde","rohan@gmail.com","Java",55,"Mumbai",true)
console.log(s5)

const s6=new Student(6,"Neha Pawar","neha@gmail.com","Python",88,"Pune",true)
console.log(s6)

//1. Display all student records.
const arr1 = [] 
arr1.push(s1)
arr1.push(s2)
arr1.push(s3)
arr1.push(s4)
arr1.push(s5)
arr1.push(s6)

console.log(`1.ele is pushed`)

for (let e of arr1) {
  
  console.log(e)
}


console.log(`2. Display only the name, email and course of each student using the map() method.`)
const result2 = arr1.map((e) => {
    return {
        name: e.name,
        email: e.email,
        course: e.course
    };
});
console.log("Name, Email and Course:");
console.log(result2);


//3. Display all students enrolled in the MERN Stack course using the filter() method.
console.log(`3. Display all students enrolled in the MERN Stack course using the filter() method.`)
 const result3 = arr1.filter((e) => {
    return e.course === "MERN Stack";
});
console.log("MERN Stack Students:");
console.log(result3);

console.log(`4. Display all students who have scored more than 75 marks using the filter() method.`)
const result4=arr1.filter((e)=>{
    return e.marks>75
});

console.log("75 greater than students")
console.log(result4)

console.log(`5. Find the student whose ID is 3 using the find() method.`)
const resut5=arr1.find((e)=>
{
    return e.id==3
});
console.log("ID=3 Students")
console.log(resut5)

console.log(`6. Sort students by their marks in descending order using the sort() method.`)
   const  result6=arr1.sort((a,b)=>{
    return b.marks - a.marks
   })
   console.log("Sorted the students")
   console.log(result6)
console.log(`7. Display the names of all students in uppercase using the map() method`)

const result7=arr1.map((e)=>{
    return e.name.toUpperCase()
});

console.log(`uppercase students`)
console.log(result7)