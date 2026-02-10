import { useState, useEffect } from 'react';
import { Container, Typography, TextField, Button, Box, Paper, MenuItem } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { createAlbum, getAlbum, updateAlbum } from '../services/albumService';
import { fetchArtists } from '../services/artistService';
import Spinner from '../components/Spinner';

export default function AlbumForm() {
    const [formData, setFormData] = useState({
        name: '',
        type: 'Pop',
        weight: 0,
        height: 0,
        artist: '',
        image: null 
    });
    const [artists, setArtists] = useState([]); 
    const [loading, setLoading] = useState(false);
    
    const navigate = useNavigate();
    const { id } = useParams();

    const MUSIC_TYPES = ['Pop', 'Rock', 'Reguetón', 'Electrónica'];

    useEffect(() => {
        const loadInitialData = async () => {
            setLoading(true);
            try {
                const artistsData = await fetchArtists();
                setArtists(artistsData);

                if (id) {
                    const albumData = await getAlbum(id);
                
                    setFormData({
                        name: albumData.name,
                        type: albumData.type,
                        weight: albumData.weight,
                        height: albumData.height,
                        artist: albumData.artist,
                        image: null
                    });
                }
            } catch (error) {
                console.error("Error al cargar datos", error);
                if (id) {
                    alert("El álbum no existe o ha sido eliminado.");
                    navigate('/albums');
                }
            } finally {
                setLoading(false);
            }
        };
        loadInitialData();
    }, [id, navigate]);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'cover') {
            setFormData({ ...formData, cover: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const data = new FormData();
        data.append('name', formData.name);
        data.append('type', formData.type);
        data.append('artist', formData.artist); 
        data.append('weight', formData.weight);
        data.append('height', formData.height);
        
        if (formData.cover) {
            data.append('image', formData.cover); 
        }

        try {
            if (id) {
                await updateAlbum(id, data);
            } else {
                await createAlbum(data); 
            }
            navigate('/albums');
        } catch (error) {
            console.error("Error al guardar el álbum:", error);
            alert("Error al guardar el álbum. Revisa que todos los campos sean correctos.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Spinner />;

    return (
        <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
            <Paper elevation={10} sx={{ 
                p: 4, bgcolor: '#000000', border: '2px solid #ff4081', borderRadius: 4 
            }}>
                <Typography variant="h4" gutterBottom align="center" sx={{ color: '#ff4081', fontWeight: 'bold' }}>
                    {id ? 'Editar Álbum' : 'Nuevo Álbum'}
                </Typography>

                <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                    <TextField
                        fullWidth label="Nombre del Álbum" name="name"
                        value={formData.name} onChange={handleChange}
                        margin="normal" required
                        sx={{ input: { color: 'white' }, label: { color: '#ff4081' }, "& .MuiOutlinedInput-root": { "& fieldset": { borderColor: "#333" } } }}
                    />

                    <TextField
                        select fullWidth label="Artista" name="artist"
                        value={formData.artist} onChange={handleChange}
                        margin="normal" required
                        sx={{ 
                            "& .MuiSelect-select": { color: 'white' },
                            label: { color: '#ff4081' } 
                        }}
                    >
                        {artists.map((artist) => (
                            <MenuItem key={artist.id} value={artist.id}>
                                {artist.first_name} {artist.last_name}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        select fullWidth label="Género" name="type"
                        value={formData.type} onChange={handleChange}
                        margin="normal" required
                        sx={{ 
                            "& .MuiSelect-select": { color: 'white' },
                            label: { color: '#ff4081' } 
                        }}
                    >
                        {MUSIC_TYPES.map((option) => (
                            <MenuItem key={option} value={option}>{option}</MenuItem>
                        ))}
                    </TextField>

                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <TextField
                            fullWidth label="Peso (MB)" name="weight" type="number"
                            value={formData.weight} onChange={handleChange}
                            margin="normal" required
                            sx={{ input: { color: 'white' }, label: { color: '#ff4081' } }}
                        />
                        <TextField
                            fullWidth label="Duración (min)" name="height" type="number"
                            value={formData.height} onChange={handleChange}
                            margin="normal" required
                            sx={{ input: { color: 'white' }, label: { color: '#ff4081' } }}
                        />
                    </Box>

                    <Typography variant="body2" sx={{ color: '#ff4081', mt: 2, mb: 1 }}>
                        Portada del Álbum:
                    </Typography>
                    <input
                        type="file"
                        name="cover"
                        accept="image/*"
                        onChange={handleChange}
                        style={{ color: 'white', marginBottom: '20px' }}
                    />

                    <Button 
                        type="submit" variant="contained" fullWidth 
                        sx={{ mt: 3, py: 1.5, bgcolor: '#ff4081', fontWeight: 'bold', '&:hover': { bgcolor: '#c51162' } }}
                    >
                        {id ? 'Actualizar' : 'Crear Álbum'}
                    </Button>

                    <Button 
                        variant="text" fullWidth sx={{ mt: 1, color: '#ff4081' }}
                        onClick={() => navigate('/albums')}
                    >
                        Volver a la lista
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}