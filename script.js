//global scope
//let=0;
//let statements can't be redeclared in the same scope
//Temporal dead zone
// console.log(a);
// var a=45;
// console.log(a);
// console.log(name);
// let name="John";
let l=12;
{
    let l=10;
    console.log("Inside:", l);
}
console.log("Outside:", l);