import React, { useState, useEffect } from 'react';
import axios from 'axios'

export default function ListPeople() {
    const [people, setPeople] = useState([]);

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users', 
            {
                headers:  {
                    "Cache-Control": "no-cache",
                    "Content-Type": "application/x-www-form-urlencoded",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "GET,POST,OPTIONS,DELETE,PUT"
                }
            }
            ).then((res) => {
                setPeople(res.data);
            },[])
    });
    return (
        people.length === 0 ? (
            <p>Loading...</p>
        ) : (
            <ul>
                {people.map((person) => <li key={person.id}>{person.name}</li>)}
            </ul>
        )
    )
}