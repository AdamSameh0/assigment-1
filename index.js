function convert(x){
x=Number(x)
return x+7
}
console.log(convert("6"));


console.log("---------------------");


function detection(x){
    if(x==false)
    {
        console.log("invalid");
    }
}
detection(false)


console.log("---------------------");



function counting(){
for(let x=0;x<11;x++)
    {
    if(x%2==0)
          {
    continue
          }
console.log(x);
    }
}
counting()

console.log("---------------------");


const x=[1,3,2,4,5,6,4,1]
 const result=x.filter(filtering)
function filtering(ages){
    return ages%2!=1
}
console.log(result);


console.log("---------------------");

function merging(x,y){
    let z=[...x,...y]
    return z
}
let e=[1,2,3]
let p=[4,5,6]
console.log(merging(e,p));


console.log("---------------------");


function whichDayImIn(num){
     switch(num){
        case 1:
            return console.log("Sunday");
            break
        case 2:
            return console.log("Monday");
            break
        case 3:
            return console.log("Teusday");
            break
        case 4:
            return console.log("Wednesday");
            break
        case 5:
            return console.log("Thursday");
            break
        case 6:
            return console.log("Friday");
            break
        case 7:
            return console.log("Saturday");
            break
        default:
            console.log("Error: UnFamiliar Number Try Again");     
     }
    }
whichDayImIn(1)




console.log("---------------------");

let arr = ["adam","sameh","mohamed"]
let lengthes= arr.map(arr => arr.length)

console.log(lengthes);



console.log("---------------------");

function divisability(x){
    if(x%3==0 && x%5==0){
        console.log("The Number Is Divisable By Both");
        
    }
}
divisability(30)

console.log("---------------------");



let z= (coffecient)=>{
   return coffecient**2
}
console.log(z(2));



console.log("---------------------");


function formate(notComplete){
   let {name,age}=ID
   console.log(name," is ",age," years old ");
   
}

const ID={
    name : "hay",
    age : 16
}

 
formate(ID)


console.log("---------------------");


function summition(...value){
    let sum=0
   for(let q=0;q<value.length;q++){
     sum+=value[q]
   }  
   return sum
}
console.log( summition(1,2,3,4,5));



console.log("---------------------");




function successMessage(){
    return new Promise((resolve , reject)=> {
     setTimeout(()=> {
        resolve("succeses");
     } , 3000)
    })
}
successMessage().then(value => console.log(value))









function largest(list){
    let biggest=Math.max(...list)
    return biggest
}
console.log(largest([1,6,8,8,9,9,34,34]));




console.log("---------------------")


function objkeys(obj){
   return Object.keys(obj)
}
const person={
    name : "kalvin",
    age : 15,
    gender : "male"
}
console.log(objkeys(person));





console.log("---------------------")
  




function splitting(theWord){
   let splitor= theWord.split(' ')
   return splitor
}
console.log(splitting("Im Happy To Day"));






console.log("---------------------")
/*     ---------bounus----------------          */

function createCounter(init){
    let current=init
   return{
    increment : function (){
     current++
     return current
    },
    decrement : function (){
        current--
        return current
    },
    reset : function(){
        current=init
        return current
    }
   }
}



/*
                     -----------Essay Questions-------     

1- forEach is a method on array while for of is a loop that works on any iterable (arrays, strings, sets, maps) and also forEach doesnt allow you to use break or continue while 
for of allows you to use break , continue and return we use forEach when we are dealing with array or we need to access to indexes easly  while we us for of when we are dealing
 with non array iterable (strings, sets, maps)
_______________________________________________________________________________________________________________________________________________________________________
___________________________________________________________________________________________________________________________________________________________________
2- TDZ is area of a block were variable is inaccessible until you initialize it with a value so if you are attempting to access a variable before its complete initialized
 it will throw a referanceError like that but as you initialize it it get out of its TDZ and return its value
 console.log(x)
 let x=5
 console.log(x)
 output: referanceError
 output: 5
 it will throw a referanceError unlike var
 var in that same situation will return undifined but after Initialization it will return its value
 console.log(x)
 let x=5
 console.log(x)
 output: undifined
 output: 5
 thats what makes var different from let and const because JavaScript automatically assigns undefined to a hoisted var variable so what that 
 means and what is hoiesting exactly Hoisting refers to JavaScript giving higher precedence to the declaration of variables, classes,
 and functions during a program’s execution Hoisting does not mean JavaScript rearranges or moves code above one another Hoisting simply gives
 higher specificity to JavaScript declarations
_______________________________________________________________________________________________________________________________________________________________________
___________________________________________________________________________________________________________________________________________________________________
3- == when you are checking the value only so if you are in if statement if("5"==5) it whould be true and block of code you wrote will procces
 unlike === it is checking the value and type so if you are in same if statement but three equal sign  if("5"===5) it would be false and the 
 block of code you wrote wont procceses
_______________________________________________________________________________________________________________________________________________________________________
___________________________________________________________________________________________________________________________________________________________________
4- try-catch simply is handling the error procces when you make a promise (async operations) in javascript try-catch is handling the error procceses to not let
your project crash with async annd await
_______________________________________________________________________________________________________________________________________________________________________
___________________________________________________________________________________________________________________________________________________________________
5- type conversion is a data type conversion from one type to another type like from number to boolean or string manually not from javascript programmer has to write code for it like :
let x=5
let y=string(x)
console.log(typeof y)
output: string
unlike Type Coercion , Type coercion is the automatic conversion of one data type to another by JavaScript during operations like
let x=5
let g="15"
let sum= g + x
console.log(sum)
console.log(typeof sum)
 output: '155'
 output: string 
 JavaScript had automatically convert the number to a string because if string is involved in arthimtic operation any will change to string
 _______________________________________________________________________________________________________________________________________________________________________
___________________________________________________________________________________________________________________________________________________________________
*/

