// Question NO 1

var e = prompt("What is your city name?");
if (e === "Karachi") {
    alert("Welcome to city of lights");
};

// Question NO 2

var f = prompt("What is your gender?");
if (f === "male") {
    alert("Good Morning Sir.");
} else {
    alert("Good Morning Ma'am.");
};

// Quetion NO 3

var g = prompt("What is the color of road traffic signal?");
if (g === "Red") {
    alert("Must Stop");
} else if (g === "Yellow") {
    alert("Ready to move");
} else {
    alert("Move now");
};

// Quetion NO 4

var d = prompt("How much fuel is remaining in your car?");
if (d < 0.25) {
    alert("Please refill the fuel in your car");
};

// Quetion NO 5

var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
};

var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}

var c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
}

if (c === 13) {
    alert("condition 2 is true");
}

if (++c < 14) {
    alert("condition 3 is true");
}

if (c === 14) {
    alert("condition 4 is true");
};

var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
};

if (true) {
    alert("True");
}

if (false) {
    alert("False");
}

if ("car" < "cat") {
    alert("car is smaller than cat");
}

// Question NO 6

var sub1Marks = +prompt("Enter Subjects Marks");
var sub2Marks = +prompt("Enter Subjects Marks");
var sub3Marks = +prompt("Enter Subjects Marks");
var obtainMarks = sub1Marks + sub2Marks + sub3Marks;
var totalMarks = 300;
var percentage = obtainMarks / totalMarks * 100;

if (percentage >= 80) {
    document.writeln("<h1>Marks Sheet</h1><br>");
    document.writeln("Total marks : " + totalMarks + "<br>");
    document.writeln("Marks obtained : " + obtainMarks + "<br>");
    document.writeln("Percentage : " + percentage + "%<br>");
    document.writeln("Grade : A-one<br>");
    document.writeln("Remarks : Excellent<br>");
}else if (percentage >= 70) {
    document.writeln("<h1>Marks Sheet</h1><br>");
    document.writeln("Total marks : " + totalMarks + "<br>");
    document.writeln("Marks obtained : " + obtainMarks + "<br>");
    document.writeln("Percentage : " + percentage + "%<br>");
    document.writeln("Grade : A<br>");
    document.writeln("Remarks : Good<br>");
}else if (percentage >= 60) {
    document.writeln("<h1>Marks Sheet</h1><br>");
    document.writeln("Total marks : " + totalMarks + "<br>");
    document.writeln("Marks obtained : " + obtainMarks + "<br>");
    document.writeln("Percentage : " + percentage + "%<br>");
    document.writeln("Grade : B<br>");
    document.writeln("Remarks : You need to improve<br>");
}else {
    document.writeln("<h1>Marks Sheet</h1><br>");
    document.writeln("Total marks : " + totalMarks + "<br>");
    document.writeln("Marks obtained : " + obtainMarks + "<br>");
    document.writeln("Percentage : " + percentage + "%<br>");
    document.writeln("Grade : Fail<br>");
    document.writeln("Remarks : Sorry<br>");
};

// Question NO 7

var secretNum = 5;
var userNum = +prompt("Enter Any Number");
if (userNum === secretNum) {
    alert("Bingo! Correct answer.");
}else if (userNum === 6) {
    alert("Close enough to the correct answer.");
};

// Question NO 8

var h = prompt("Enter Any Number");
if (h % 3 === 0) {
   alert(h + " is divisible by 3");
};

// Question NO 9

var i = prompt("Enter Any Number");
if (i % 2 === 0) {
    alert("You enter an Even Number");
}else {
    alert("You enter an Odd Number");
};

// Question NO 10

var t = +prompt("What is your city temperature?");
if (t > 40) {
    alert("It is too hot outside.");
}else if (t > 30) {
    alert("The Weather today is Normal.");
}else if (t > 20) {
    alert("Today's Weather is cool.");
}else if (t > 10) {
    alert("OMG! Today's weather is so Cool.");
};

// Question NO 11

var firstNum = +prompt("Enter First Number");
var secondNum = +prompt("Enter Second Number");
var operators = prompt("Enter Only Operators Like +, -, *, /, %");
if (operators === "+") {
    var addition = firstNum + secondNum;
    alert("The sum of two numbers is : " + addition);
}else if (operators === "-") {
    var subtraction = firstNum - secondNum;
    alert("The subtract of two numbers is : " + subtraction);
}else if (operators === "*") {
    var multiplication = firstNum * secondNum;
    alert("The multiply of two numbers is : " + multiplication);
}else if (operators === "/") {
    var division = firstNum / secondNum;
    alert("The division of two numbers is : " + division);
}else if (operators === "%") {
    var modulus = firstNum % secondNum;
    alert("The modulus of two numbers is : " + modulus);
};