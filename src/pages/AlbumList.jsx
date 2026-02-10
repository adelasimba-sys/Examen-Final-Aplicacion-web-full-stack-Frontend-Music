import { Grid, Container, Box, Typography, Button } from '@mui/material';
import { Add } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAlbums, deleteAlbum } from '../services/albumService';
import AlbumCard from '../components/AlbumCard'; 
import Spinner from '../components/Spinner';

export default function AlbumList() {
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const isLoggedIn = localStorage.getItem('access_token') !== null;

    const loadAlbums = () => {
        setLoading(true);
        fetchAlbums()
            .then((data) => setAlbums(data))
            .catch((err) => { 
                console.error("Error:", err); 
                alert("Error obteniendo los álbumes");
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        loadAlbums();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de que deseas eliminar este álbum?")) {
            try {
                await deleteAlbum(id);
                setAlbums(albums.filter(a => a.id !== id));
            } catch (err) {
                console.error("Detalle del error al eliminar:", err);
                alert("No se pudo eliminar el álbum");
            }
        }
    };

    if (loading) return <Spinner />;

    return (
        <Container sx={{ mt: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4, alignItems: 'center' }}>
                <Typography variant="h4" sx={{ color: '#ff4081', fontWeight: 'bold' }}>
                    Catálogo de Álbumes
                </Typography>
                {isLoggedIn && (
                    <Button 
                        variant="contained" 
                        startIcon={<Add />}
                        onClick={() => navigate('/add-album')}
                        sx={{ 
                            bgcolor: '#ff4081', 
                            '&:hover': { bgcolor: '#c51162' },
                            borderRadius: '20px',
                            fontWeight: 'bold'
                        }}
                    >
                        Nuevo Álbum
                    </Button>
                )}
            </Box>

            {/* Usamos el Grid estándar para evitar el error de sintaxis */}
            <Grid container spacing={3}>
                {albums.length === 0 ? (
                    <Grid item xs={12}>
                        <Typography sx={{ color: 'white', textAlign: 'center', mt: 4, opacity: 0.6 }}>
                            No hay álbumes disponibles por el momento.
                        </Typography>
                    </Grid>
                ) : (
                    albums.map((album) => (
                    
                        <Grid item key={album.id} xs={12} sm={6} md={4}>
                            <AlbumCard album={album} onDelete={handleDelete} />
                        </Grid>
                    ))
                )}
            </Grid>
        </Container>
    );
}