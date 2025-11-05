import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';

import HomeIcon from '@mui/icons-material/Home';
import StarIcon from '@mui/icons-material/Star';

const drawerWidth = 240;

function Sidebar() {
    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: drawerWidth,
                    boxSizing: 'border-box',
                    borderRight: 'none',
                },
            }}
        >
            <List>
                <ListItem sx={{ paddingY: 2 }}>
                    <ListItemText primary="Test" />
                </ListItem>

                <ListItemButton> 
                    <ListItemIcon><HomeIcon /></ListItemIcon>
                    <ListItemText primary="Homepage" />
                </ListItemButton>
                
                <ListItemButton selected> 
                    <ListItemIcon><StarIcon /></ListItemIcon>
                    <ListItemText primary="Reviews" />
                </ListItemButton>
            </List>

        </Drawer>
    );
}
export default Sidebar;