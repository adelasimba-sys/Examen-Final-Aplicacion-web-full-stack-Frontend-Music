import { useEffect, useState } from 'react';
import { Container, Typography, Grid, Card, CardContent, CardActions, CardMedia, IconButton, Button, Box } from '@mui/material';
import { Edit, Delete, Add } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { fetchArtists, deleteArtist } from '../services/artistService';
import Spinner from '../components/Spinner';

export default function ArtistList() {
    const [artists, setArtists] = useState([]); 
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();
    const isLoggedIn = localStorage.getItem('access_token') !== null;
    const mediaUrl = import.meta.env.VITE_MEDIA_URL;

    const getImageUrl = (img) => {
        if (!img) return 'https://via.placeholder.com/200';
        if (img.startsWith('http') || img.startsWith('data:')) return img;
        const path = img.startsWith('/') ? img : `/${img}`;
        return `${mediaUrl}${path}`;
    };

    const loadArtists = async () => {
        setLoading(true);
        try {
            const data = await fetchArtists();
            setArtists(data);
        } catch (err) {
            console.error("Error al cargar artistas:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadArtists();
    }, []);

    if (loading) return <Spinner />;

    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de eliminar a este artista?")) {
            try {
                await deleteArtist(id);
                setArtists(artists.filter(t => t.id !== id));
            } catch (err) {
                console.error("Error técnico al eliminar artista:",err);
                alert("No se pudo eliminar al artista");
            }
        }
    };

    return (
        <Container sx={{ mt: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" sx={{ color: '#ff4081', fontWeight: 'bold' }}>
                    Lista de Artistas
                </Typography>
                
                {isLoggedIn && (
                    <Button 
                        variant="contained" 
                        startIcon={<Add />}
                        onClick={() => navigate('/add-artist')}
                        sx={{ bgcolor: '#ff4081', '&:hover': { bgcolor: '#c51162' } }}
                    >
                        Nuevo Artista
                    </Button>
                )}
            </Box>

            <Grid container spacing={3}>
                {artists.map((artist) => (
                    <Grid item key={artist.id} xs={12} sm={6} md={4}>
                        <Card sx={{ 
                            bgcolor: '#121212', 
                            border: '1px solid #333',
                            transition: '0.3s',
                            '&:hover': { borderColor: '#ff4081' }
                        }}>
                            <CardMedia
                                component="img"
                                height="220"
                                image={getImageUrl(artist.picture)}
                                alt={artist.first_name}
                                sx={{ filter: 'grayscale(20%)' }}
                            />
                            <CardContent sx={{ color: 'white' }}>
                                <Typography variant="h6" sx={{ color: '#ff4081' }}>
                                    {artist.first_name} {artist.last_name}
                                </Typography>
                                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                    Nivel de Fama: {artist.level}
                                </Typography>
                                <Typography variant="body2" sx={{ opacity: 0.6 }}>
                                    Nacimiento: {artist.birth_date}
                                </Typography>
                            </CardContent>
                            <CardActions sx={{ justifyContent: 'flex-end', p: 2 }}>
                                {isLoggedIn && (
                                    <>
                                        <IconButton
                                            sx={{ color: '#ff4081' }}
                                            onClick={() => navigate(`/edit-artist/${artist.id}`)}
                                        >
                                            <Edit />
                                        </IconButton>
                                        <IconButton
                                            sx={{ color: '#ff1744' }}
                                            onClick={() => handleDelete(artist.id)}
                                        >
                                            <Delete />
                                        </IconButton>
                                    </>
                                )}
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
}