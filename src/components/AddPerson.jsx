import React, { useState } from 'react';
import axios from 'axios'
export default function AddPerson({ setPeople }) {
    const [formData, setFormData] = useState({
        name: '',
        username: '',
        email: '',
        street: '',
        lat: ''
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        const user = {
            name: formData.name,
            username: formData.username,
            email: formData.email,
            address: {
                street: formData.street,
                geo: {
                    lat: formData.lat
                }
            }
        };
        axios.post("https://jsonplaceholder.typicode.com/users", user).then(res => {
            console.log(res);
            console.log(res.data);
            // Agregar la nueva persona al estado
            setPeople(prevPeople => [...prevPeople, res.data]);
        })
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label>
                    Person Name:
                    <input type="text" name="name" value={formData.name} onChange={handleChange} />
                </label>
                <br />
                <label>
                    Username:
                    <input type="text" name="username" value={formData.username} onChange={handleChange} />
                </label>
                <br />
                <label>
                    Email:
                    <input type="email" name="email" value={formData.email} onChange={handleChange} />
                </label>
                <br />
                <label>
                    Address (Street):
                    <input type="text" name="street" value={formData.street} onChange={handleChange} />
                </label>
                <br />
                <label>
                    Geo (Latitude):
                    <input type="text" name="lat" value={formData.lat} onChange={handleChange} />
                </label>
                <br />
                <button type="submit">Add</button>
            </form>
        </div>
    )
}
