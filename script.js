function rectangle() {
    var l = Number(prompt("Enter the length"));
    var w = Number(prompt("Enter the width"));
    var p = 2 * (l + w);
    document.getElementById("result").innerHTML = "Perimeter of Rectangle: " + p;
}

function square() {
    var s = Number(prompt("Enter the side"));
    var p = 4 * s;
    document.getElementById("result").innerHTML = "Perimeter of Square: " + p;
}

function triangle() {
    var a = Number(prompt("Enter side 1"));
    var b = Number(prompt("Enter side 2"));
    var c = Number(prompt("Enter side 3"));
    var p = a + b + c;
    document.getElementById("result").innerHTML = "Perimeter of Triangle: " + p;
}

function circle() {
    var r = Number(prompt("Enter the radius"));
    var p = 2 * Math.PI * r;
    document.getElementById("result").innerHTML = "Perimeter of Circle: " + p;
}