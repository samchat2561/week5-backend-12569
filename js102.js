//1.Function Scope
if (true) {
    var x = "Hello Var";
}
console.log(x);

function test() {
    var y = "Function Scope";
}

console.log(y);