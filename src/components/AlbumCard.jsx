import { Button, Card, CardActions, CardContent, CardMedia, Typography, IconButton, Box } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function AlbumCard({ album, onDelete }) {
    const navigate = useNavigate();
    const mediaUrl = import.meta.env.VITE_MEDIA_URL;
    const isLoggedIn = localStorage.getItem('access_token') !== null;
    
    // Función robusta para la imagen
    const getImageUrl = (img) => {
        
        if (!img) return "https://placehold.co/400x400/222/ff4081?text=Sin+Portada";
        
        if (img.startsWith('http') || img.startsWith('data:')) return img;
        
        const path = img.startsWith('/') ? img : `/${img}`;
        return `${mediaUrl}${path}`; 
    };

    return (
        <Card sx={{ 
            height: '100%', 
            display: 'flex', 
            flexDirection: 'column',
            bgcolor: '#121212', 
            border: '1px solid #333',
            borderRadius: '12px',
            transition: '0.3s',
            '&:hover': { 
                borderColor: '#ff4081', 
                boxShadow: '0 0 15px rgba(255, 64, 129, 0.3)'
            }
        }}>
            <CardMedia
                component="img"
                height={220}
                // AlbumForm
                image={getImageUrl(album.image)} 
                alt={album.name}
                sx={{ 
                    objectFit: 'cover',
                    borderBottom: '1px solid #222'
                }}
            />
            
            <CardContent sx={{ flexGrow: 1, color: 'white' }}>
                <Typography variant="h6" sx={{ color: '#ff4081', fontWeight: 'bold', lineHeight: 1.2 }}>
                    {album.name}
                </Typography>
                <Box sx={{ mt: 1.5 }}>
                    <Typography variant="body2" sx={{ color: '#aaa' }}>
                        <b>Género:</b> {album.type}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#777', mt: 0.5 }}>
                        {album.weight} MB • {album.height} min
                    </Typography>
                </Box>
            </CardContent>
            
            <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                <Button size="small" sx={{ color: '#ff4081', textTransform: 'none' }}>
                    Ver más
                </Button>
                
                <Box>
                    {isLoggedIn && (
                        <>
                            <IconButton 
                                size="small"
                                sx={{ color: '#ff4081', '&:hover': { bgcolor: 'rgba(255,64,129,0.1)' } }} 
                                onClick={() => navigate(`/edit-album/${album.id}`)}
                            >
                                <Edit fontSize="small" />
                            </IconButton>
                            <IconButton 
                                size="small"
                                sx={{ color: '#ff1744', '&:hover': { bgcolor: 'rgba(255,23,68,0.1)' } }} 
                                onClick={() => onDelete(album.id)}
                            >
                                <Delete fontSize="small" />
                            </IconButton>
                        </>
                    )}
                </Box>
            </CardActions>
        </Card>
    );
}