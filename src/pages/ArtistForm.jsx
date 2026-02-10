import { useState, useEffect } from 'react';
import { Container, Typography, TextField, Button, Box, Paper, Avatar } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { createArtist, getArtist, updateArtist } from '../services/artistService';
import Spinner from '../components/Spinner';

export default function ArtistForm() {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        birth_date: '',
        level: 1,
        picture: null 
    });
    const [preview, setPreview] = useState(null); 
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const { id } = useParams(); 

    useEffect(() => {
        const loadData = async () => {
            if (id) {
                setLoading(true);
                try {
                    const data = await getArtist(id);
                    setFormData(data);
                } catch (error) {
                    console.error("Error cargando artista", error);
                } finally {
                    setLoading(false);
                }
            }
        };
        loadData();
    }, [id]); 

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({ ...formData, picture: file }); 
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
    
        const data = new FormData();
        Object.keys(formData).forEach(key => {
            if (key === 'picture' && typeof formData[key] === 'string') return; 
            data.append(key, formData[key]);
        });

        try {
            if (id) {
                await updateArtist(id, data);
            } else {
                await createArtist(data);
            }
            navigate('/artists');
        } catch (error) {
            console.error("Error en la operación del artista:", error);
            alert("Error al guardar el artista");
        }
    };

    if (loading) return <Spinner />;

    return (
        <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
            <Paper elevation={10} sx={{ 
                p: 4, 
                bgcolor: '#1a1a1a', // Fondo negro grisáceo
                border: '1px solid #ff4081', // Borde rosado
                borderRadius: 3 
            }}>
                <Typography variant="h4" gutterBottom align="center" sx={{ color: '#ff4081', fontWeight: 'bold' }}>
                    {id ? 'Editar Artista' : 'Nuevo Artista'}
                </Typography>

                <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                    <TextField
                        fullWidth label="Nombre" name="first_name"
                        value={formData.first_name} onChange={handleChange}
                        margin="normal" required
                        sx={{ input: { color: 'white' }, label: { color: '#ff4081' } }}
                    />
                    <TextField
                        fullWidth label="Apellido" name="last_name"
                        value={formData.last_name} onChange={handleChange}
                        margin="normal" required
                        sx={{ input: { color: 'white' }, label: { color: '#ff4081' } }}
                    />
                    <TextField
                        fullWidth label="Fecha de Nacimiento" name="birth_date"
                        type="date" value={formData.birth_date} onChange={handleChange}
                        margin="normal" InputLabelProps={{ shrink: true }} required
                        sx={{ input: { color: 'white' }, label: { color: '#ff4081' } }}
                    />
                    <TextField
                        fullWidth label="Nivel de Fama" name="level"
                        type="number" value={formData.level} onChange={handleChange}
                        margin="normal" required
                        sx={{ input: { color: 'white' }, label: { color: '#ff4081' } }}
                    />

                    <Box sx={{ mt: 3, mb: 2, textAlign: 'center' }}>
                        <Button
                            variant="outlined"
                            component="label"
                            sx={{ color: '#ff4081', borderColor: '#ff4081', mb: 2 }}
                        >
                            Subir Foto
                            <input type="file" hidden accept="image/*" onChange={handleFileChange} />
                        </Button>
                        
                        {preview && (
                            <Avatar src={preview} sx={{ width: 100, height: 100, mx: 'auto', border: '2px solid #ff4081' }} />
                        )}
                    </Box>

                    <Button 
                        type="submit" variant="contained" fullWidth 
                        sx={{ mt: 2, py: 1.5, bgcolor: '#ff4081', '&:hover': { bgcolor: '#c51162' } }}
                    >
                        {id ? 'Guardar Cambios' : 'Registrar Artista'}
                    </Button>

                    <Button 
                        variant="text" fullWidth sx={{ mt: 1, color: '#aaa' }}
                        onClick={() => navigate('/artists')}
                    >
                        Cancelar
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}