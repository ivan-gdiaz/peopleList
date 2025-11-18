import React, { useState } from 'react';
import axios from 'axios';
export default function RemovePerson({ setPeople }) {
    const [id, setId] = useState(null);
    const handleChange = (event) => {
        setId(event.target.value);
    }
    const handleSubmit = (event) => {
        event.preventDefault();
        axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => {
            console.log("borrado ID: " + id);
            console.log(res.data);
            // Actualizar el estado eliminando la persona con ese id
            setPeople(prevPeople => prevPeople.filter(person => person.id !== parseInt(id)));
        })
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label>
                    Person ID:
                    <input type="text" name="id"
                        onChange={handleChange} />
                </label>
                <button type="submit">Delete</button>
            </form>
        </div>
    )
}
