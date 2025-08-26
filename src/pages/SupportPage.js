import { Grid, Container, Typography, Button, Stack } from '@mui/material';
// components
import Page from '../components/Page';
import Iconify from '../components/Iconify';



// ----------------------------------------------------------------------

export default function SupportPage() {

  return (
    <Page title="Главная">
      <Container maxWidth="xl">
        <Grid container spacing={3}>
          <Grid item xs={16} sm={6} md={4}>
              <Typography variant='h6'> Контакты службы поддержки</Typography>
              <Typography> Если нужна помощь - напишите в чат службы поддержки.</Typography>
              <Stack sx={{mt: 2}} direction="row" spacing={2}>
                    <Button href="https://wa.clck.bar/79257950806" fullWidth size="large" color="inherit" variant="outlined">
                    <Iconify icon="ant-design:whats-app-outlined" color="#32cd32" width={24} height={24} />
                    </Button>

                    <Button href="https://tlgg.ru/mashchenko_01" fullWidth size="large" color="inherit" variant="outlined">
                    <Iconify icon="cib:telegram" color="#1877F2" width={24} height={24} />
                    </Button>
                </Stack>
          </Grid>

        </Grid>
        
      </Container>
    </Page>
  );
}
