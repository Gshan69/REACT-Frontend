import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AppBar, Box, Button, Collapse, Drawer, List, ListItemButton, Menu, MenuItem,
  ThemeProvider, Toolbar, Typography, createTheme, useMediaQuery
} from '@mui/material';

const theme = createTheme({
  palette: { mode: 'dark', primary: { main: '#c3a66e' }, background: { paper: '#173e35' } },
  typography: { fontFamily: 'Arial, "Segoe UI", sans-serif', button: { textTransform: 'none' } },
  shape: { borderRadius: 4 }
});

const groups = [
  { label: 'About', links: [['University overview', '/about'], ['Campus life', '/campus'], ['International community', '/international']] },
  { label: 'Academics', links: [['Programmes', '/academics'], ['Schools & departments', '/departments'], ['Faculty directory', '/faculty'], ['Research & innovation', '/research'], ['Career outcomes', '/placements']] },
  { label: 'Admissions', links: [['How to apply', '/admissions'], ['Scholarships', '/scholarships'], ['Downloads', '/downloads']] },
  { label: 'Community', links: [['Alumni', '/alumni-login'], ['Contact', '/contact'], ['FAQs', '/faq']] }
];

function Brand() {
  return <Box component="a" href="/index" className="wordmark" aria-label="Alderbrook University home">
    <span className="crest" aria-hidden="true"><b>A</b><i>✦</i></span>
    <span><strong>Alderbrook</strong><small>UNIVERSITY</small></span>
  </Box>;
}

function UniversityNavigation() {
  const compact = useMediaQuery('(max-width: 1050px)');
  const [menu, setMenu] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const [expanded, setExpanded] = useState('');
  return <>
    <div className="utility"><div className="wrap utility-inner">
      <span><i className="pulse" /> ALDERBROOK UNIVERSITY <b>·</b> Bengaluru, India</span>
      <span><a href="/campus">Visit campus</a><a href="/downloads">Resources</a><a href="/login">Portal sign in</a></span>
    </div></div>
    <AppBar position="sticky" elevation={0} className="site-header" sx={{ top: 0, zIndex: 20, background: '#122c25ed', borderBottom: '1px solid #ffffff15', backdropFilter: 'blur(18px)' }}>
      <Toolbar disableGutters className="wrap nav-inner" sx={{ minHeight: '83px !important', display: 'flex', gap: '27px' }}>
        <Brand />
        {compact ? <Button onClick={() => setDrawer(true)} aria-label="Open navigation" sx={{ marginLeft: 'auto', color: '#e0c589', minWidth: 40, fontSize: 23 }}>☰</Button> :
          <Box component="nav" aria-label="Main navigation" className="main-nav" sx={{ gap: '19px', marginLeft: 'auto' }}>
            {groups.map(group => <React.Fragment key={group.label}>
              <Button id={'nav-' + group.label} aria-haspopup="menu" aria-expanded={menu?.label === group.label ? 'true' : undefined}
                onClick={event => setMenu({ label: group.label, anchor: event.currentTarget, links: group.links })}
                sx={{ color: '#e1e4dc', fontSize: 12, minWidth: 0, padding: 0, '&:hover': { color: '#e0c589', background: 'transparent' } }}>
                {group.label}<Box component="span" sx={{ color: '#c3a66e', pl: .5 }}>⌄</Box>
              </Button>
            </React.Fragment>)}
            <a href="/research">Research</a><a href="/placements">Placements</a>
          </Box>}
        <Box className="nav-cta" sx={{ marginLeft: compact ? 0 : '9px' }}>
          {!compact && <a href="/login" className="nav-sign">Sign in</a>}
          <Button component="a" href="/admissions#apply" className="button button-gold" sx={{ color: '#1b2b23', background: '#c3a66e', fontSize: 11, fontWeight: 700, padding: '11px 20px', '&:hover': { background: '#e0c589' } }}>Apply now&nbsp; ↗</Button>
        </Box>
      </Toolbar>
    </AppBar>
    <Menu anchorEl={menu?.anchor} open={Boolean(menu)} onClose={() => setMenu(null)}
      slotProps={{ paper: { sx: { background: '#f3efe4', color: '#21362e', borderTop: '3px solid #c3a66e', minWidth: 240, borderRadius: 0 } } }}>
      {menu?.links.map(([label, href]) => <MenuItem key={href} component="a" href={href} onClick={() => setMenu(null)} sx={{ fontSize: 13, borderBottom: '1px solid #d9d3c5', '&:hover': { background: '#e5dfcf' } }}>{label}</MenuItem>)}
    </Menu>
    <Drawer anchor="right" open={drawer} onClose={() => setDrawer(false)} slotProps={{ paper: { sx: { width: 'min(340px, 90vw)', background: '#173e35', color: '#f4f1e8', padding: 2 } } }}>
      <Typography sx={{ color: '#e0c589', fontFamily: 'Georgia, serif', fontSize: 24, mb: 2 }}>Alderbrook University</Typography>
      <List disablePadding>
        <ListItemButton component="a" href="/index">Home</ListItemButton>
        {groups.map(group => <React.Fragment key={group.label}>
          <ListItemButton onClick={() => setExpanded(expanded === group.label ? '' : group.label)}>{group.label} <Box component="span" sx={{ ml: 'auto' }}>⌄</Box></ListItemButton>
          <Collapse in={expanded === group.label}><List disablePadding>{group.links.map(([label, href]) => <ListItemButton key={href} component="a" href={href} sx={{ pl: 4, fontSize: 13 }}>{label}</ListItemButton>)}</List></Collapse>
        </React.Fragment>)}
        {[['Research', '/research'], ['Placements', '/placements'], ['Sign in', '/login']].map(([label, href]) => <ListItemButton key={href} component="a" href={href}>{label}</ListItemButton>)}
      </List>
    </Drawer>
  </>;
}

const root = document.getElementById('material-nav-root');
if (root) createRoot(root).render(<ThemeProvider theme={theme}><UniversityNavigation /></ThemeProvider>);
