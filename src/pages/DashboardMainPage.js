import { useState, useEffect } from 'react'
// @mui
import { useTheme } from '@mui/material/styles';
import { Grid, Container, Typography } from '@mui/material';
// components
import Page from '../components/Page';
// sections
import {
  AppUploadedAds,
  AppWidgetSummary,
} from '../sections/@dashboard/app';
import { useAuth } from '../hook/useAuth'

// ----------------------------------------------------------------------

export default function DashboardMainPage() {
  const { token } = useAuth()
  const theme = useTheme();
  const [ads, setAds] = useState([]);
  const [update, setUpdate] = useState(false);
  async function fetchAds(){
    let response = await fetch('http://127.0.0.1:8000/api/advertisements/',
        {
            headers:{ 
              Authorization: `token ${token}`,
              'Content-Type': 'application/json',  
            },
        })
    let data = await response.json();
    setAds(data)
    setUpdate(false)
    console.log(data)
  }

    useEffect(() => {
      fetchAds()
    }, [update]);

  return (
    <Page title="Главная">
      <Container maxWidth="xl">
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <AppWidgetSummary title="Рекламы загружено" total={ads.length} icon={'eva:checkmark-square-fill'} />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <AppWidgetSummary title="Рекламы проанализировано" total={ads.filter(x => x.is_analyzed==true).length} icon={'eva:trending-up-fill'} />
          </Grid>

          <Grid item xs={12} md={6} lg={12}>
            <AppUploadedAds
              onUpdate={setUpdate}
              data={ads}
              title="Мои рекламы"
            />
          </Grid>

        </Grid>
        
      </Container>
    </Page>
  );
}
