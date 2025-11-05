import Box from '@mui/material/Box';
import Sidebar from './components/layouts/Sidebar';
import MainContent from './components/layouts/MainContent';

function App() {
  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar />
      <MainContent />
    </Box>
  );
}
export default App;