let balance = 0;
let pin = 1234;
let history = [];

function login() {
  let enteredPin = document.getElementById("pinInput").value;
  if (enteredPin == pin) {
    document.getElementById("message").innerText = "Login Successful!";
    document.getElementById("atmOptions").style.display = "block";
  } else {
    document.getElementById("message").innerText = "Wrong PIN!";
  }
}

function checkBalance() {
  document.getElementById("output").innerText = "Your Balance: Rs. " + balance;
}

function deposit() {
  let amount = prompt("Enter amount to deposit:");
  amount = parseFloat(amount);
  if (amount > 0) {
    balance += amount;
    history.push("Deposited Rs." + amount);
    document.getElementById("output").innerText = "Deposited Successfully!";
  }
}
function withdraw() {
  let amount = prompt("Enter amount to withdraw:");
  amount = parseFloat(amount);
  if (amount > 0 && amount <= balance) {
    balance -= amount;
    history.push("Withdrew Rs." + amount);
    document.getElementById("output").innerText = "Withdrawal Successful!";
  } else {
    document.getElementById("output").innerText = "Insufficient Balance!";
  }
}

function miniStatement() {
  let output = "Mini Statement:\n";
  if (history.length === 0) {
    output += "No transactions yet.";
  } else {
    history.forEach((item, index) => {
      output += (index + 1) + ". " + item + "\n";
    });
  }
  alert(output);
}