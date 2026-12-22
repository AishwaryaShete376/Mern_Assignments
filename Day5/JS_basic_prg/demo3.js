function f1(n1,n2)
{
    console.log(`Inside in Function f1- ${n1+n2}`)
}

const myf1=f1
f1(10,20)
myf1(11,22)