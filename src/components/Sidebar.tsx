import React, { useState } from 'react';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Collapse,
  Avatar,
  useTheme,
  useMediaQuery,
  alpha
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dashboard as DashboardIcon,
  FolderOpen as ProjectsIcon,
  Assignment as OrdersIcon,
  School as CoursesIcon,
  Person as UserIcon,
  Business as CorporateIcon,
  Article as BlogIcon,
  Group as SocialIcon,
  AccountBox as AccountIcon,
  Star as FavoritesIcon,
  History as RecentlyIcon,
  ExpandLess,
  ExpandMore
} from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';

const drawerWidth = 280;

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path?: string;
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
  {
    id: 'favorites',
    label: 'Favorites',
    icon: <FavoritesIcon sx={{ fontSize: 20 }} />,
    children: [
      { id: 'overview', label: 'Overview', icon: null, path: '/' },
      { id: 'projects', label: 'Projects', icon: null, path: '/projects' }
    ]
  },
  {
    id: 'recently',
    label: 'Recently',
    icon: <RecentlyIcon sx={{ fontSize: 20 }} />,
    children: [
      { id: 'overview-recent', label: 'Overview', icon: null, path: '/' },
      { id: 'projects-recent', label: 'Projects', icon: null, path: '/projects' }
    ]
  }
];

const dashboardItems: MenuItem[] = [
  { id: 'default', label: 'Default', icon: <DashboardIcon sx={{ fontSize: 20 }} />, path: '/' },
  { id: 'ecommerce', label: 'eCommerce', icon: <OrdersIcon sx={{ fontSize: 20 }} />, path: '/orders' },
  { id: 'projects-dash', label: 'Projects', icon: <ProjectsIcon sx={{ fontSize: 20 }} />, path: '/projects' },
  { id: 'courses', label: 'Online Courses', icon: <CoursesIcon sx={{ fontSize: 20 }} />, path: '/courses' }
];

const pageItems: MenuItem[] = [
  {
    id: 'user-profile',
    label: 'User Profile',
    icon: <UserIcon sx={{ fontSize: 20 }} />,
    children: [
      { id: 'overview-profile', label: 'Overview', icon: null, path: '/profile' },
      { id: 'projects-profile', label: 'Projects', icon: null, path: '/profile/projects' },
      { id: 'campaigns', label: 'Campaigns', icon: null, path: '/profile/campaigns' },
      { id: 'documents', label: 'Documents', icon: null, path: '/profile/documents' },
      { id: 'followers', label: 'Followers', icon: null, path: '/profile/followers' }
    ]
  },
  { id: 'account', label: 'Account', icon: <AccountIcon sx={{ fontSize: 20 }} />, path: '/account' },
  { id: 'corporate', label: 'Corporate', icon: <CorporateIcon sx={{ fontSize: 20 }} />, path: '/corporate' },
  { id: 'blog', label: 'Blog', icon: <BlogIcon sx={{ fontSize: 20 }} />, path: '/blog' },
  { id: 'social', label: 'Social', icon: <SocialIcon sx={{ fontSize: 20 }} />, path: '/social' }
];

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onMobileClose }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const location = useLocation();
  const navigate = useNavigate();
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    favorites: true,
    recently: false,
    'user-profile': false
  });

  const handleToggle = (itemId: string) => {
    setOpenItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    if (isMobile && onMobileClose) {
      onMobileClose();
    }
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const renderMenuItem = (item: MenuItem, level: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isOpen = openItems[item.id];
    const active = item.path ? isActive(item.path) : false;

    return (
      <React.Fragment key={item.id}>
        <ListItem disablePadding sx={{ pl: level * 2 }}>
          <ListItemButton
            onClick={() => {
              if (hasChildren) {
                handleToggle(item.id);
              } else if (item.path) {
                handleNavigation(item.path);
              }
            }}
            sx={{
              minHeight: 44,
              borderRadius: 1.5,
              mx: 1,
              mb: 0.5,
              backgroundColor: active ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
              color: active ? theme.palette.primary.main : theme.palette.text.primary,
              '&:hover': {
                backgroundColor: alpha(theme.palette.primary.main, 0.05),
              },
              transition: 'all 0.2s ease-in-out',
            }}
          >
            {item.icon && (
              <ListItemIcon
                sx={{
                  minWidth: 36,
                  color: active ? theme.palette.primary.main : theme.palette.text.secondary,
                }}
              >
                {item.icon}
              </ListItemIcon>
            )}
            <ListItemText
              primary={item.label}
              primaryTypographyProps={{
                fontSize: '0.875rem',
                fontWeight: active ? 600 : 500,
              }}
              sx={{ ml: item.icon ? 0 : 3 }}
            />
            {hasChildren && (
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {isOpen ? <ExpandLess sx={{ fontSize: 20 }} /> : <ExpandMore sx={{ fontSize: 20 }} />}
              </motion.div>
            )}
          </ListItemButton>
        </ListItem>
        {hasChildren && (
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Collapse in={isOpen} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {item.children?.map(child => renderMenuItem(child, level + 1))}
                  </List>
                </Collapse>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </React.Fragment>
    );
  };

  const drawerContent = (
    <>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar
          sx={{
            width: 32,
            height: 32,
            backgroundColor: theme.palette.primary.main,
            fontSize: '0.875rem',
            fontWeight: 600
          }}
        >
          B
        </Avatar>
        <Typography variant="h6" fontWeight={600}>
          ByeWind
        </Typography>
      </Box>

      <Box sx={{ px: 2 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ 
            px: 2, 
            py: 1, 
            display: 'block',
            textTransform: 'uppercase',
            letterSpacing: 1,
            fontSize: '0.75rem',
            fontWeight: 600
          }}
        >
          Favorites
        </Typography>
        <List dense>
          {menuItems.map(item => renderMenuItem(item))}
        </List>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ 
            px: 2, 
            py: 1, 
            display: 'block',
            textTransform: 'uppercase',
            letterSpacing: 1,
            fontSize: '0.75rem',
            fontWeight: 600,
            mt: 2
          }}
        >
          Dashboards
        </Typography>
        <List dense>
          {dashboardItems.map(item => renderMenuItem(item))}
        </List>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ 
            px: 2, 
            py: 1, 
            display: 'block',
            textTransform: 'uppercase',
            letterSpacing: 1,
            fontSize: '0.75rem',
            fontWeight: 600,
            mt: 2
          }}
        >
          Pages
        </Typography>
        <List dense>
          {pageItems.map(item => renderMenuItem(item))}
        </List>
      </Box>
    </>
  );

  return (
    <>
      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', lg: 'block' },
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            borderRight: `1px solid ${theme.palette.divider}`,
            backgroundColor: theme.palette.background.paper,
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: theme.palette.background.paper,
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;