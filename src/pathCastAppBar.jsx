import { predictiveUrl, projectLinks } from './projectLinks';
import './index.css';
import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import { createTheme, ThemeProvider } from '@mui/material/styles';


const theme = createTheme({
    typography: {
        fontFamily: [
            '"Segoe UI"',
            'Tahoma',
            'Geneva',
            'Verdana',
            'sans-serif',
        ].join(','),
    },
});

const drawerWidth = 240;
const navItems = [
    ['Predictive AI', predictiveUrl],
    ...Object.entries(projectLinks),
];

// Responsive Menu
function PathCastAppBar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
      <List>
        {navItems.map(([item, href]) => (
          <ListItem key={item} disablePadding>
            <ListItemButton sx={{ textAlign: 'center' }} href={href}>
              <ListItemText primary={item} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <ThemeProvider theme={theme}>
        <Toolbar component="nav" aria-label="Main navigation">
            <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { xs: 'flex', sm: 'flex', lg: 'none' }, margin: '0px' }}
            >
            <MenuIcon />
            </IconButton>
            <Box sx={{ display: { xs: 'none', sm: 'none', lg: 'flex' } }}>
            {navItems.map(([item, href]) => (
                <Button key={item} sx={{ color: 'black', textTransform: 'none' }} href={href}>
                {item}
                </Button>
            ))}
            </Box>
        </Toolbar>
        <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
            keepMounted: true, // Better open performance on mobile.
            }}
            sx={{
            display: { xs: 'block', sm: 'block', lg: 'none' },
            '& .MuiDrawer-paper': {
                boxSizing: 'border-box',
                width: drawerWidth,
            }
            }}
        >
            {drawer}
        </Drawer>
    </ThemeProvider>
  );
}

export default PathCastAppBar;

