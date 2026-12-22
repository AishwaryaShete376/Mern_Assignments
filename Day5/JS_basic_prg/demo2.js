// default argument function

function f1(n1=0,n2=0,n3=0,n4=0)
{
    console.log(`addition - ${n1+n2+n3+n4}`)
}
f1()
f1(10)
f1(10,20)
f1(10,20,30)