// Variables
console.log(x);
var x = 10;
console.log(x);

// Array
let numbers = [10, 30, 50, 60];
console.log("Array Values:", numbers);

// Object (Parent & Child)
const person = {
  firstName: "Amna",
  lastName: "Ghyas",
  age: 18,
  eyeColor: "White",
  child: { firstName: "Fizza", lastName: "Rasheed" }
};
console.log(person);
console.log(person.child);
console.log(person.firstName);
console.log(person.age);

// Push & Pop
let values = [10, 30, 50, 60];
values.push(30);
console.log(values);

let digits = [10, 30, 50, 60];
digits.pop();
console.log(digits);

// Matrix Example
let matrix = [
  [10, 30, 50, 60],
  [10, 30, 50, 60],
  [10, 30, 50, 60]
];
console.log(matrix[1][2]);

// Parent & Child Object Example
let student = {
  name: "Amna",
  rollNo: "117",
  marks: 85,
  result: function() {
    if (this.marks >= 50) console.log("Pass");
    else console.log("Fail");
  }
};
student.result();

// DOM Manipulation
document.getElementById("me").innerHTML = "Text changed successfully!";

function changeText() {
  document.getElementById("mess").innerHTML = "Text changed successfully!";
}

// Menu (Calculator / Temperature / Grades)
function showMenu() {
  let choice = "";
  while (choice !== "4") {
    choice = prompt(
      "Choose an option:\n1. Calculator (+ - * /)\n2. Temperature (C ↔ F)\n3. Score to Grade\n4. Exit"
    );

    if (choice === "1") {
      let num1 = parseFloat(prompt("Enter first number:"));
      let op = prompt("Enter operator (+, -, *, /):");
      let num2 = parseFloat(prompt("Enter second number:"));
      let result;

      if (op === "+") result = num1 + num2;
      else if (op === "-") result = num1 - num2;
      else if (op === "*") result = num1 * num2;
      else if (op === "/") result = num1 / num2;
      else result = "Invalid operator!";

      alert("Result: " + result);
    } 
    else if (choice === "2") {
      let temp = parseFloat(prompt("Enter temperature:"));
      let type = prompt("Convert to (C/F)?").toUpperCase();
      if (type === "C") alert("Celsius: " + ((temp - 32) * 5/9).toFixed(2));
      else if (type === "F") alert("Fahrenheit: " + ((temp * 9/5) + 32).toFixed(2));
      else alert("Invalid choice!");
    } 
    else if (choice === "3") {
      let score = parseInt(prompt("Enter your score (0-100):"));
      let grade;
      if (score >= 90) grade = "A+";
      else if (score >= 80) grade = "B";
      else if (score >= 70) grade = "C";
      else if (score >= 60) grade = "D";
      else grade = "F";
      alert("Your grade is: " + grade);
    } 
    else if (choice === "4") alert("Exiting program... Goodbye!");
    else alert("Invalid choice! Please try again.");
  }
}

// Get values from form
function getvalue() {
  let Name = document.getElementById("name").value;
  let Email = document.getElementById("email").value;
  let Password = document.getElementById("password").value;
  console.log(Name, Email, Password);
}

// Get value & log
function getValue() {
  const name = document.getElementById("name").value;
  console.log("Name Entered:", name);
  alert("Hello " + name + "!");
}

// Event Listener for form
document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const emailValue = document.getElementById("email").value;
  console.log("Email Entered:", emailValue);
  alert("Email Logged: " + emailValue);
});

// Display input on page
function showInput() {
  const text = document.getElementById("textInput").value;
  document.getElementById("display").textContent = text;
  console.log("Displayed:", text);
}

// Interactive greeting
function changeGreeting() {
  const greet = document.getElementById("greet");
  greet.textContent = "Welcome to JavaScript DOM!";
  greet.style.color = "#5a0000";
  console.log("Text Changed to Welcome Message");
}
