function success(data)
{
    return { status:"Success", data}
}

function error(message)
{
    return { status:"Error",message}
}

module.exports={success,error}