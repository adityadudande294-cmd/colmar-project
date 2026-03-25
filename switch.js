let n = 7;

switch (n % 2) {
  case 0:
    console.log("Even");
    break;
  case 1:
    console.log("Odd");
    break;
  default:
    console.log("null");
}

let age =20 ;
age >=18 ? console.log("adult") : console.log("minor");
console.log(age);



function add(a,b){
    return a+b;
}
add(20,30);