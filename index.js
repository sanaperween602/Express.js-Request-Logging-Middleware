const express=require ("express");
const app=express();
//middleware
// let requestcount=0;
// function requestincreaser(req,res,next)
// {
//     requestcount=requestcount+1;
//     console.log("total request count is:",requestcount);
//     next();
// }
// function finalsum(req,res)
// {
//     const a=parseInt(req.query.a);
//     const b=parseInt(req.query.b);
//     res.json({
//         ans: a+b
//     })
// }
// app.get("/add", requestincreaser , finalsum)

//method 
//host
 //route
 //date
function loggermiddleware(req,res,next)
{
    console.log("method is",req.method);
    console.log("host is",req.hostname);
    console.log("route is ",req.url);
    console.log(new Date());
    next();
}
app.use(loggermiddleware);

app.get("/add",function(req,res)
{
    
    const a =parseInt(req.query.a);
    const b=parseInt(req.query.b);
    res.json({
        ans:a*b
    })
})

app.get("/mul",function(req,res)
{
    // requestincreaser(req,res);
    const a =parseInt(req.query.a);
    const b=parseInt(req.query.b);
    res.json({
        ans:a*b
    })
})

app.listen(3000, function()
{
    console.log("server is running on port 3000");

});