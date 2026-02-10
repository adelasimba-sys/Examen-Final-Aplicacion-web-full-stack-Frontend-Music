import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Header from './components/Header';
import './App.css';

// Importación de las nuevas páginas de Música
import ArtistList from './pages/ArtistList';
import ArtistForm from './pages/ArtistForm';
import AlbumList from './pages/AlbumList';
import AlbumForm from './pages/AlbumForm';
import LoginPage from './pages/LoginPage';

// Configuración Tema Negro y Rosado
const darkPinkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#ff4081',
    },
    background: {
      default: '#000000', 
      paper: '#121212',  
    },
    text: {
      primary: '#ffffff',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={darkPinkTheme}>
      <CssBaseline /> {/* Fondo negro automáticamente */}
      <Router>
        <Header />
        <Routes>
          {/* Rutas principale, por defecto mostramos los artistas */}
          <Route path="/" element={<ArtistList />} />
          
          {/* Rutas de Artistas */}
          <Route path="/artists" element={<ArtistList />} />
          <Route path="/add-artist" element={<ArtistForm />} />
          <Route path="/edit-artist/:id" element={<ArtistForm />} />

          {/* Rutas de Álbumes */}
          <Route path="/albums" element={<AlbumList />} />
          <Route path="/add-album" element={<AlbumForm />} />
          <Route path="/edit-album/:id" element={<AlbumForm />} />

          {/* Autenticación */}
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;