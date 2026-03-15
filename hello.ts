function    greet(name: string): string {
    return `Hello, ${name}!`;
}

const message: string = greet("World");
console.log(message);

const color: string = "blue";
let fullname: string = 'Alice Smith';
let age: number = 30;
let sentence: string = `Hello, my name is ${fullname}. I'll be at ${age + 1} years old this year. My favorite color is ${color}.`;
console.log(sentence);

const displayScoreAsync = async ()  => {
    const scores: number[] = [85, 90, 78];
    return scores;
}

displayScoreAsync().then(e => {
    console.log('Scores:', e);
});