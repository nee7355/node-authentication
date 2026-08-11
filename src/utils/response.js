exports.sucess = (res, message, data=null)=>{

    return res.status.json({
        sucess:true,
        message,
        data
    })
}
exports.error = (res, message, code)=>{

    return res.status.json({
        sucess:false,
        message,
    });
}
