let again = true;

while (again) {
  let numInput = prompt("Enter a number between 1 and 100:");

  let num = parseInt(numInput);
  
  if (isNaN(num) || num < 1 || num > 100) {
    alert("Invalid input. Please enter a number between 1 and 100.");
    continue;
  }

  let sum = (num * (num + 1)) / 2;
  alert(`The sum of numbers from 1 to ${num} is ${sum}.`);

  let continueInput = prompt("Do you want to enter another number? (y/n):").toLowerCase();
  if (continueInput !== 'y' && continueInput !== 'yes') {
    again = false;
    alert("Thank you for using the program. Goodbye!");
  }
}
