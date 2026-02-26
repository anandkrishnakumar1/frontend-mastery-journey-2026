var x = 10;

function outer() {
    var y = 20;
    function inner() {
        var z = 30;
        console.log(x, y, z, "INNER");
    }
    inner();
    console.log(x, y, "OUTER");
}
outer();

//=======================================================================================

function one() {
    console.log("ONE");
    two();
}

function two() {
    console.log("TWO");
    three();
}

function three() {
    console.log("THREE");
}

one();