

let start = Number(prompt('nam start: '));
let stop = Number(prompt('nam stop: '));
let result = 1;
let sum = 0;
if (start > stop) {
    let temp = start;
    start = stop
    stop = temp
}
    for (let i = start; i <= stop; i++) {
        alert("Hello World!" + i);
        result = result * i;
        sum = sum + i;
        }
let range = "";

for (let i = start; i <= stop; i++) {
    range += i + " ";
}
alert(range);

alert(sum);

alert(result);

