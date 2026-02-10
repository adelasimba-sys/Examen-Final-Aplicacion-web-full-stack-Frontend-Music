import { Box, Button, TextField, Typography, Paper, Container } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";
import Spinner from "../components/Spinner";

export default function LoginPage() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [loginData, setLoginData] = useState({
        username: '',
        password: ''
    });

    const handleChange = (e) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const responseData = await login(loginData.username, loginData.password);
            
            // Verificamos que el token venga en la respuesta
            if (responseData && responseData.access_token) {
                localStorage.setItem('access_token', responseData.access_token);
                alert("Inicio de sesión exitoso");
                navigate('/');
                window.location.reload();
            }
        } catch (error) {
            console.error("Error detallado de login:", error.response?.data || error.message);
        
            alert("Error al iniciar sesión: Verifica tu usuario o la configuración de OAuth2.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Spinner />;

    return (
        <Container maxWidth="xs" sx={{ mt: 8 }}>
            <Paper elevation={10} sx={{ 
                p: 4, 
                bgcolor: '#121212', 
                border: '1px solid #ff4081', 
                borderRadius: 3,
                textAlign: 'center'
            }}>
                <Typography variant="h4" sx={{ color: '#ff4081', mb: 3, fontWeight: 'bold' }}>
                    Login
                </Typography>

                <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <TextField 
                        label="Usuario" name="username" variant="outlined"
                        value={loginData.username} onChange={handleChange} required
                        fullWidth
                        sx={{ input: { color: 'white' }, label: { color: '#ff4081' }, "& .MuiOutlinedInput-root": { "& fieldset": { borderColor: "#333" } } }}
                    />
                    <TextField
                        label="Contraseña" name="password" type="password"
                        value={loginData.password} onChange={handleChange} variant="outlined" required
                        fullWidth
                        sx={{ input: { color: 'white' }, label: { color: '#ff4081' }, "& .MuiOutlinedInput-root": { "& fieldset": { borderColor: "#333" } } }}
                    />
                    <Button 
                        type="submit" variant="contained" 
                        sx={{ bgcolor: '#ff4081', py: 1.5, fontWeight: 'bold', '&:hover': { bgcolor: '#c51162' } }}
                    >
                        Entrar
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}