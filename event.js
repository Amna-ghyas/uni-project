// Click event
function clickEvent() {
  alert("Button Clicked!");
  console.log("Click Event Triggered");
}

// Mouse over
function mouseOver() {
  console.log("Mouse Over Event Triggered");
  alert("Mouse is over the text!");
}

// Mouse out
function mouseOut() {
  console.log("Mouse Out Event Triggered");
  alert("Mouse moved away!");
}

// Keydown
function keyDownEvent() {
  console.log("Key Pressed!");
}

// Double click
function doubleClickEvent() {
  alert("Button Double Clicked!");
  console.log("Double Click Event Triggered");
}

// Change
function changeEvent() {
  let color = document.getElementById("colorSelect").value;
  console.log("Selected Color:", color);
  alert("You selected: " + color);
}

// Submit event (using event listener)
document.getElementById("myForm").addEventListener("submit", function(event) {
  event.preventDefault();
  let name = document.getElementById("name").value;
  console.log("Form Submitted:", name);
  alert("Form Submitted! Name: " + name);
});

// Mouse move
document.getElementById("moveArea").addEventListener("mousemove", function() {
  console.log("Mouse Moving in Box!");
});

// Focus
function focusEvent() {
  console.log("Input Focused");
}

// Blur
function blurEvent() {
  console.log("Input Lost Focus");
}


try {
  // 🧩 Code that might cause an error
  let num = 10;
  console.log(num.toUpperCase()); // ❌ This will cause an error (num is not a string)
} 
catch (error) {
  // ⚠️ This runs if an error occurs in the try block
  console.log("Something went wrong!");
  console.log("Error details:", error.message);
}

console.log("Program continues safely...");


try {
  // 🧩 Code that might cause an error
  let number = 5;
  console.log(number.toUpperCase()); // ❌ Error (number is not a string)
} 
catch (error) {
  // ⚠️ Runs only if an error happens in try block
  console.log("An error occurred!");
  console.log("Error details:", error.message);
} 
finally {
  // ✅ Always runs — no matter what (error or no error)
  console.log("This part always executes (cleanup or closing tasks).");
}

console.log("Program continues normally..."); 