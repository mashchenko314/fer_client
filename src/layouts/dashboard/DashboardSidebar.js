import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
// material
import { styled } from '@mui/material/styles';
import { Box, Link, Button, Drawer, Typography, Avatar, Divider } from '@mui/material';
// hooks
import useResponsive from '../../hook/useResponsive';
// components
import Scrollbar from '../../components/Scrollbar';
import NavSection from '../../components/NavSection';
//
import navConfig from './NavConfig';
import { useAuth } from '../../hook/useAuth'
import avatar from '../../static/avatar.jpg'

import Iconify from '../../components/Iconify';

// ----------------------------------------------------------------------

const DRAWER_WIDTH = 280;

const RootStyle = styled('div')(({ theme }) => ({
  [theme.breakpoints.up('lg')]: {
    flexShrink: 0,
    width: DRAWER_WIDTH,
  },
}));


// ----------------------------------------------------------------------

DashboardSidebar.propTypes = {
  isOpenSidebar: PropTypes.bool,
  onCloseSidebar: PropTypes.func,
};

export default function DashboardSidebar({ isOpenSidebar, onCloseSidebar }) {
  const { pathname } = useLocation();
  const { signout, user } = useAuth()


  const isDesktop = useResponsive('up', 'lg');

  useEffect(() => {
    if (isOpenSidebar) {
      onCloseSidebar();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);


  const renderContent = (
    <Scrollbar
      sx={{
        height: 1,
        '& .simplebar-content': { height: 1, display: 'flex', flexDirection: 'column' },
      }}
    >

      <Box sx={{ mt:5, mb: 1, mx: 3.5 }}>
        <Link underline="none" component={RouterLink} to="#">
            <Avatar src={avatar} />
            <Box sx={{ mt: 2}}>
              <Typography variant="h6" sx={{ color: 'text.primary' }}>
                {user}
              </Typography>
            </Box>
        </Link>
      </Box>
      <Divider sx={{ my: 1 }}></Divider>

      <NavSection navConfig={navConfig.path1} />
      <Divider sx={{ my: 1 }}></Divider>
      <NavSection navConfig={navConfig.path2} />
      

      <Box sx={{ flexGrow: 1 }} />

      <Box sx={{ mt: 80, ml: 2 }}>
      <Button color="secondary" onClick={signout} startIcon={<Iconify icon='eva:log-out-fill' color='text.secondary' width={24} height={24} />}>Выйти</Button>
      </Box>
    </Scrollbar>
  );

  return (
    <RootStyle>
      {!isDesktop && (
        <Drawer
          open={isOpenSidebar}
          onClose={onCloseSidebar}
          PaperProps={{
            sx: { width: DRAWER_WIDTH },
          }}
        >
          {renderContent}
        </Drawer>
      )}

      {isDesktop && (
        <Drawer
          open
          variant="persistent"
          PaperProps={{
            sx: {
              width: DRAWER_WIDTH,
              bgcolor: 'background.default',
              borderRightStyle: 'dashed',
            },
          }}
        >
          {renderContent}
        </Drawer>
      )}
    </RootStyle>
  );
}
