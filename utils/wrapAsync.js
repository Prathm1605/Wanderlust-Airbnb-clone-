module.exports = (fn)=>{
    return (req,res,next)=>{
        fn(req,res,next).catch(next);
    }
}

/*The wrap async function is used when any route throws an error instead of using try catch
block we can use this wrapAsync */