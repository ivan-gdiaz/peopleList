import React, { useState } from 'react';
import axios from 'axios';
import { 
    TextField, 
    Button, 
    Box, 
    Paper, 
    Typography, 
    Grid 
} from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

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
            setPeople(prevPeople => [...prevPeople, res.data]);
            // Limpiar el formulario
            setFormData({
                name: '',
                username: '',
                email: '',
                street: '',
                lat: ''
            });
        })
    }

    return (
        <Paper elevation={3} sx={{ p: 4, maxWidth: 800, mx: 'auto', mt: 2 }}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <PersonAddIcon /> Add New Person
            </Typography>
            <Box component="form" onSubmit={handleSubmit} noValidate>
                <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            required
                            fullWidth
                            label="Name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            variant="outlined"
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            required
                            fullWidth
                            label="Username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            variant="outlined"
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            required
                            fullWidth
                            label="Email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            variant="outlined"
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            required
                            fullWidth
                            label="Address (Street)"
                            name="street"
                            value={formData.street}
                            onChange={handleChange}
                            variant="outlined"
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            required
                            fullWidth
                            label="Geo (Latitude)"
                            name="lat"
                            value={formData.lat}
                            onChange={handleChange}
                            variant="outlined"
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <Button 
                            type="submit" 
                            variant="contained" 
                            size="large"
                            fullWidth
                            startIcon={<PersonAddIcon />}
                            sx={{ mt: 2 }}
                        >
                            Add Person
                        </Button>
                    </Grid>
                </Grid>
            </Box>
        </Paper>
    )
}
