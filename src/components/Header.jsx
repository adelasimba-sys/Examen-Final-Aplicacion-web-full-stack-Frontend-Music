import { AppBar, Button, Toolbar, Box, Typography } from "@mui/material";
import MusicNoteIcon from '@mui/icons-material/MusicNote'; // Icono de música
import './Header.css';
import { logout } from "../services/authService";
import { useNavigate, Link } from "react-router-dom";

export default function Header() {
    const isLoggedIn = localStorage.getItem('access_token') !== null;
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            alert("Sesión cerrada exitosamente");
            navigate('/login');
        } catch (error) {
            console.error("Error al cerrar sesión", error);
            localStorage.removeItem("access_token");
            navigate('/login');
        }
    };

    return (
        <AppBar position="static" sx={{ bgcolor: '#000000', borderBottom: '2px solid #ff4081' }}>
            <Toolbar sx={{ justifyContent: 'space-between' }}>
                {/* Logo o Título con estilo Rosado */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <MusicNoteIcon sx={{ color: '#ff4081', fontSize: 35 }} />
                    <Typography variant="h6" sx={{ color: '#ff4081', fontWeight: 'bold', letterSpacing: 1 }}>
                        MUSIC MANAGER
                    </Typography>
                </Box>

                {/* Botones de Navegación */}
                <Box>
                    <Button color="inherit" component={Link} to="/artists" sx={{ '&:hover': { color: '#ff4081' } }}>
                        Artistas
                    </Button>
                    <Button color="inherit" component={Link} to="/albums" sx={{ '&:hover': { color: '#ff4081' } }}>
                        Álbumes
                    </Button>

                    {isLoggedIn ? (
                        <>
                            <Button color="inherit" component={Link} to="/add-artist" sx={{ '&:hover': { color: '#ff4081' } }}>
                                + Artista
                            </Button>
                            <Button color="inherit" component={Link} to="/add-album" sx={{ '&:hover': { color: '#ff4081' } }}>
                                + Álbum
                            </Button>
                            <Button 
                                variant="outlined" 
                                onClick={handleLogout}
                                sx={{ 
                                    ml: 2, 
                                    color: '#ff4081', 
                                    borderColor: '#ff4081',
                                    '&:hover': { bgcolor: '#ff4081', color: 'white' } 
                                }}
                            >
                                Salir
                            </Button>
                        </>
                    ) : (
                        <Button 
                            variant="contained" 
                            component={Link} 
                            to="/login"
                            sx={{ bgcolor: '#ff4081', '&:hover': { bgcolor: '#c51162' } }}
                        >
                            Login
                        </Button>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
}