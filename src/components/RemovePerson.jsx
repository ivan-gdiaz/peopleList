import React, { useState } from 'react';
import axios from 'axios';
import { 
    TextField, 
    Button, 
    Box, 
    Paper, 
    Typography 
} from '@mui/material';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';

export default function RemovePerson({ setPeople }) {
    const [id, setId] = useState('');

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
            // Limpiar el campo
            setId('');
        })
    }

    return (
        <Paper elevation={3} sx={{ p: 4, maxWidth: 800, mx: 'auto', mt: 2 }}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <PersonRemoveIcon /> Remove Person
            </Typography>
            <Box component="form" onSubmit={handleSubmit} noValidate>
                <TextField
                    required
                    fullWidth
                    label="Person ID"
                    name="id"
                    type="number"
                    value={id}
                    onChange={handleChange}
                    variant="outlined"
                    sx={{ mb: 3 }}
                />
                <Button 
                    type="submit" 
                    variant="contained" 
                    color="error"
                    size="large"
                    fullWidth
                    startIcon={<PersonRemoveIcon />}
                >
                    Delete Person
                </Button>
            </Box>
        </Paper>
    )
}
