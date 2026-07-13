const place = "Tbilisi";
let age = 20;
let user = "";
let student = null;
const ticket = true;

console.log(place);
console.log(age);
console.log(user);
console.log(student);
console.log(ticket);

const livingPlace = prompt("Where do you live?");
console.log("I live in " + livingPlace);

const isStudent = confirm("Are you a student?");
console.log(isStudent);

const hasTicket = confirm("Do you have a ticket?");
console.log(hasTicket);

const userName = prompt("What is your name?");
console.log("my name is " + userName);

const userAge = prompt("How old are you?");
console.log("I am " + Number(userAge) + " years old.");

console.log(
  "You will be " + (Number(userAge) + 10) + " years old in 10 years.",
);
