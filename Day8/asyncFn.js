async function getMessage()
{
    console.log("Message Displaying")
    await new Promise(resolve => setTimeout(resolve,5000))
    console.log("Displayed Message")

}

console.log("Before Message Displaying().....")
getMessage()
console.log("After Displaying Message().....")