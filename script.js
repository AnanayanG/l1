// Task 1
//student is the object
var student = {"name":"Ananayan","age":12}
document.write(typeof(student)+ "<br>")



//lets convert the student obj to JSON format
var kkkk= JSON.stringify(student)
document.write(kkkk+"<br>") //kkkk is the JON text



//now lets convert kkkk JSON into objects

var newobj=JSON.parse(kkkk)
document.write(newobj+"<br>")
document.write("student:",newobj.name+"<br>")
document.write("age:",newobj.age+"<br>")


//Task 2
function Displayer(value)
{
    document.getElementById("result").innerHTML=value;

}
function Calculator(num1, num2, Callback)
{
    let sum= num1 + num2;
    Callback(sum);
}
Calculator(5, 5, Displayer);

//Task 3
function myDisplayer(some) 
{
    document.getElementById("demo").innerHTML=some;
}
function sum(a,b) 
{
    var sum = a + b;
    myDisplayer(sum)
}
let myPromise = new Promise(function(myResolve,myReject)
{
    let x=0
    if (x == 0)
    { 
        myResolve("OK"); //When successful
    }
else 
{
    myReject("Error"); //When error
}
}
);
myPromise.then(
    function(value) {sum (5,5); },
    function(error) {sum (error); }
);
