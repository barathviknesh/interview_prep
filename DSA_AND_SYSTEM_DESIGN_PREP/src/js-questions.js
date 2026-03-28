// 1. Write a Program to reverse a string in JavaScript.
const reverseStr = (str) => { return str.split("").reverse().join("") };
// 2. Write a Program to check whether a string is a palindrome string.
const palindrome = (str) => {
    let reverse = str.split("").reverse().join("")
    return str === reverse;
};
// 3. Find the largest number in an array in JavaScript.
let largestNum = (arr) => {

    let lrg = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > lrg) {
            lrg = arr[i]
        }
    };
    return lrg;
};
// 4. How Remove the first element from an array in JavaScript?
let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
array.slice(1)
// 5. Write a Program to use a callback function?
function greet(name, callback) {
    callback(`Hello ${name}`)
};
greet("Barath", message => console.log(message));
// 6. Write a code to create an arrow function?
const add = (a, b) => a + b;
add(2, 2);
// 7. Write a Program to add a property to an object?
const obj = { name: "Barath" };
console.log(obj)
obj.age = 28;
// {name: 'Barath', age: 28}
delete obj.age;
// 15. Write a Program to find a sum of an array?
const sumofarr = (arr) => {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i]
    };
    return sum;
};
// 17. Write a Program to print Fibonacci sequence up to n terms?
const fibonacci = (num) => {
    let num1 = 0;
    let num2 = 1;
    let nextnum;
    for (let i = 1; i <= num; i++) {
        console.log(num1);
        nextnum = num1 + num2;
        num1 = num2;
        num2 = nextnum;
    };
};
// 18. Write a Program to find factorial of a number?
const factorial = (num) => {
    let answer = 1;
    for (let i = 2; i <= num; i++) {
        answer *= i
    }
    return answer
};
// 20. Write a Program to print the frequency of elements in an array?
const freq = (arr) => {

    let obj = {};

    for (let i = 0; i < arr.length; i++) {
        if (obj[arr[i]]) {
            obj[arr[i]] += 1
        } else {
            obj[arr[i]] = 1
        }
    }
    return obj;

};
// 21. Write a Program to count the occurrences of a character in a string in JavaScript?
const repeatChar = (str, char) => { return str.split(char).length - 1 }
// for loop
const repeatForLoop = (str, char) => {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            count += 1
        }
    }
    return count
}
// 24. Write a Program to sort an array in Ascending Order in JavaScript?
const ascendingArr = (arr) => {

    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] > arr[j]) {
                let temp = arr[i];
                arr[i] = arr[j]
                arr[j] = temp
            }
        }
    }
    return arr
};
// 25. Write a Program to sort an array in Descending Order in JavaScript?
const descendingArr = (arr) => {

    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] < arr[j]) {
                let temp = arr[i];
                arr[i] = arr[j]
                arr[j] = temp
            }
        }
    }
    return arr
};
// 26. Write a Program to merge two arrays in JavaScript?
const mergeTwoArr = (arr1, arr2) => { return arr1.concat(arr2) };
// 28. Find the Union of Two Arrays in JavaScript?
const unionArr = (arr1, arr2) => {
    return [...new Set([...arr1, ...arr2])];
};
// 30. Write a Program to find the minimum value in an array in JavaScript?
const minValArr = (arr) => {

    let min = arr[i];

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] < min) {
            min = arr[i]
        }

    }
    return min
}
const mathMin = (arr) => {
    return Math.min(...arr)
}
// 31. Check if a String Contains Another String in JavaScript?
const findSubString = (str, substr) => {
    return str.indexOf(substr) !== -1
};
findSubString('GeeksForGeeks', "For");
// 32. Find the First Non-Repeated Character in a String in JavaScript?
const nonRepeatingFirstChar = (str) => {
    let obj = {};

    for (let char of str) {
        console.log(char, "char")
        if (obj[char]) {
            obj[char] += 1
        } else {
            obj[char] = 1
        }
    };

    for (let c of str) {
        if (obj[c] === 1)
            return c

    }
    return obj
};
// Find the Longest Word in a String in JavaScript?
const longestWord = (str) => {
    let words = str.split(" ");
    let longest = "";
    for (let word of words) {
        if (longest.length < word.length) {
            longest = word
        }
    }
    return longest
};
longestWord('GeeksForGeeks is great')
// 34. Capitalize the First Letter of Each Word in a Sentence in JavaScript?
const capFirstLetterOfWord = (sentence) => {
    let words = sentence.split(" ")
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i]?.charAt(0)?.toUpperCase() + words[i]?.slice(1)
    };
    console.log(words)
    return words.join(" ")
};
// 35. Convert an Array of Strings to Uppercase in JavaScript?
const upperStringinArr = (arr) => {
    let up = []
    for (let i = 0; i < arr.length; i++) {
        up[i] = arr[i].toUpperCase()
    }
    return up
}
// 36. Write a Program to reverse an array in JavaScript?
const reverseArr = (arr) => {
    reverse = []
    for (let i = arr.length - 1; i >= 0; i--) {
        reverse.push(arr[i])
    }
    return reverse;
};
// 38. Remove falsy Values from an array in JavaScript?
let falsy = [0, 5, false, 6, '', 7]
const removeFalsyValue = (arr) => {
    let trueArr = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i]) {
            trueArr.push(arr[i])
        }
    };
    return trueArr;
};
// 46. Check if Two Strings are Anagrams or not in JavaScript?
const isAnagramSort = (str1, str2) => {
    if (str1.length !== str2.length) return false;
    let a = str1.toLowerCase().split("").sort().join("");
    let b = str2.toLowerCase().split("").sort().join("");
    console.log(a, b)
    if (a === b) {
        return "yes"
    } else {
        return "No"
    }
};
// 47. Find the maximum difference between two numbers in an array in JavaScript?
const diffInArr = (arr) => {
    let min = arr[0];
    let max = arr[0];
    let diff;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i]
        }
        if (arr[i] > max) {
            max = arr[i]
        }
    }
    diff = max - min;
    console.log(min, max, diff)
};
// 48. Remove Duplicates from an Array in JavaScript?
const duplicateVal = (arr) => {
    let cleanArr = [];

    for (let i = 0; i < arr.length; i++) {
        if (!cleanArr.includes(arr[i])) {
            cleanArr.push(arr[i])
        }
    }
    return cleanArr
};
// 49. Count Vowels in a String in JavaScript?
const countVowels = (str) => {

    let vowels = "aeiou";
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++
        }
    }
    return count;
};
// 50. Get Unique Characters from a String in JavaScript?
const uniqueChar = (str) => {

    let unique = [];

    for (let i = 0; i < str.length; i++) {
        if (!unique.includes(str[i])) {
            unique.push(str[i])
        }
    }

    return unique.join("")
};
// 51. secound largest number in array?
const secoundLrg = (arr) => {

    let first = arr[0]
    let secound = arr[0]

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > first) {
            secound = first;
            first = arr[i];
        } else if (arr[i] > secound && arr[i] !== first) {
            secound = arr[i]
        }

    }
    return secound
};