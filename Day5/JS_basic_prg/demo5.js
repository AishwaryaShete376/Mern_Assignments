function higherorderfunction(fn)
{
    fn()
}

function f1()
{
    console.log("Inside f1")
}

function f2()
{
    console.log("Inside f2")
}
higherorderfunction(f1)
higherorderfunction(f2)