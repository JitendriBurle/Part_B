let nums = [10, 3, 7, 20, 13, 2];
const squares = nums.map(num => num * num);
console.log(squares);

const isPrime = (n) => {
    if(n < 2) return false;
    for(let i = 2; i <= Math.sqrt(n); i++){
        if(n % i == 0) return false;
    }
    return true;
};
const primes = nums.filter(isPrime);
console.log(primes);

const sum = nums.reduce((acc, curr) => acc + curr, 0);
console.log(sum);

const descending = nums.sort((a, b) => b - a);
console.log(descending);
