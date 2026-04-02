import React, { useEffect, useState } from "react";


export const FetchAPI = () => {

    const [data, setData] = useState([]);
    //fetch
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => setData(data))
            .catch((e) => console.log(e))
            .finally(() => console.log("clean-up!"))
    }, []);

    // promise
    const getData = (url: string) => {
        new Promise((resolve, reject) => {
            fetch(url)
                .then((res) => res.json())
                .then((res) => resolve(res))
                .catch((e) => reject())
        })
    };

    // promsie allSettled
    // Promise.allSettled([
    //     getData("https://jsonplaceholder.typicode.com/posts/1"),
    //     getData("https://jsonplaceholder.typicode.com/posts/2"),
    //     getData("https://jsonplaceholder.typicode.com/posts/3")
    // ]).then((e) => console.log(e, "Promise all success"))
    //     .catch((e) => console.log(e, "promise all error"))

    // promise Race
    // Promise.race([
    //     getData("https://jsonplaceholder.typicode.com/posts/1"),
    //     getData("https://jsonplaceholder.typicode.com/posts/2"),
    //     getData("https://jsonplaceholder.typicode.com/posts/3")
    // ]).then((e) => console.log(e, "Promise race success"))
    //     .catch((e) => console.log(e, "promise all error"))

    // promise Race
    // Promise.all([
    //     getData("https://jsonplaceholder.typicode.com/posts/1"),
    //     getData("https://jsonplaceholder.typicode.com/posts/2"),
    //     getData("https://jsonplaceholder.typicode.com/posts/3")
    // ]).then((e) => console.log(e, "Promise all"))
    //     .catch((e) => console.log(e, "promise all"))


    function* gen() {

        // yield fetch("https://jsonplaceholder.typicode.com/users")
        //     .then((res) => res.json())
        //     .then((data) => setData(data))
        // yield fetch("https://jsonplaceholder.typicode.com/users")
        //     .then((res) => res.json())
        //     .then((data) => setData(data))
        // yield fetch("https://jsonplaceholder.typicode.com/users")
        //     .then((res) => res.json())
        //     .then((data) => setData(data))
    };

    const generator = gen();

    generator.next();
    generator.return();
    // generator.throw();

    return (
        <>
            <h2>Fetch Api</h2>
            {data.map((val: any) => <h4 id={val.id}>{val?.name}</h4>)}
        </>
    )

};