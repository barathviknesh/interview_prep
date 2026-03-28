// DEBOUNCE vs THROTTLE

// Debounce delays, throttle limits frequency

function debounce(func: any, delay: number) {
    let timeout: any;
    return function (...args: any[]) {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}



const search = debounce( , 200)

