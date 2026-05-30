// ============================================
// RECURSION PROJECT
// ============================================

// Fibonacci - Iterative approach
export function fibs(n) {
    if (n <= 0) { return []; }
    if (n === 1) { return [0]; }
    const fibonacci = [0, 1];

    for (let i = 2; i < n; i++) {
        let last = fibonacci[fibonacci.length - 1];
        let secLast = fibonacci[fibonacci.length - 2];
        let sum = last + secLast;
        fibonacci.push(sum);
    }
    return fibonacci;
}

// Fibonacci - Recursive approach
export function fibsRec(n) {

    if (n <= 0) { return []; }
    if (n === 1) { return [0]; }
    if (n === 2) { return [0, 1]; }

    const prev = fibsRec(n - 1);
    const nextNum = prev[prev.length - 1] + prev[prev.length - 2];
    return [...prev, nextNum];

}

// Merge Sort
export function mergeSort(arr) {
    if (arr.length === 0) { return []; }
    if (arr.length === 1) { return arr; }
    const left = arr.slice(0, (arr.length / 2));
    const right = arr.slice((arr.length / 2));
    return merge(mergeSort(left), mergeSort(right));
}

// Helper function for merge sort
function merge(left, right) {
    let merged = [];
    let leftIndex = 0;
    let rightIndex = 0;
    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] <= right[rightIndex]) {
            merged.push(left[leftIndex]);
            leftIndex++;
        } else {
            merged.push(right[rightIndex]);
            rightIndex++;
        }
    }
    return merged.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
}

// ============================================
// RECURSION EXERCISES
// ============================================

// Factorial
export const factorial = function (num) {
    if (num < 0 || !Number.isInteger(num)) {
        return undefined;
    }
    return num === 0 ? 1 : num * factorial(num - 1);
};

// Contains
export const contains = function (object, value) {
    for (const key in object) {
        const val = object[key];

        if ((Number.isNaN(value) && Number.isNaN(val)) || val === value) {
            return true;
        }

        if (typeof val === "object" && val !== null && contains(val, value)) {
            return true;
        }
    }
    return false;
};

// Total Integers
export const totalIntegers = function (subject) {

    let total = 0;

    if (Array.isArray(subject)) {
        subject.forEach(key => {
            if (Number.isInteger(key)) {
                total++;
            } else if (Array.isArray(key) || typeof key === 'object') {
                total += totalIntegers(key);
            }
        });
        return total;
    }
    if (typeof subject === 'object') {
        for (const key in subject) {
            if (Number.isInteger(subject[key])) {
                total++;
            } else if (typeof subject[key] === 'object' || Array.isArray(subject[key])) {
                total += totalIntegers(subject[key]);
            }
        }
        return total;
    }
};

// Permutations
export const permutations = function (arr) {

    if (arr.length === 0) {
        return [[]];
    }

    let result = [];


    for (let i = 0; i < arr.length; i++) {

        const element = arr[i];
        const remaining = arr.slice(0, i).concat(arr.slice(i + 1));

        const permsOfRemaining = permutations(remaining);

        permsOfRemaining.forEach((perm) => {
            result.push([element, ...perm]);
        });
    }

    return result;
};

// Pascal
export const pascal = function (n) {
    const currentRow = [1];
    if (n === 1) {
        return currentRow;
    }

    const previousRow = pascal(n - 1);
    previousRow.forEach((number, i) => {
        const right = previousRow[i + 1] ?? 0;
        const left = previousRow[i];
        currentRow.push(left + right);
    })
    return currentRow;
};
