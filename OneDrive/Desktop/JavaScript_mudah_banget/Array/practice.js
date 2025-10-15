let i = 0; let j = 0; while (i < 9) { i++; j = i * 3; console.log(3, "*", i, "=", j); }

for (let i = 0; i < 10; i++) {
    for (let j = 1; j < 10; j++) {
        console.log('3 *', j, "=", i += 3);
    }
}

let computer = 'rock';
let mine = 'paper';
switch (mine) {
    case 'scissor':
        console.log('lose');
        break;
    case 'rock':
        console.log('drew');
        break;
    case 'paper':
        console.log('win');
        break;
}