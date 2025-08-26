import PropTypes from 'prop-types';
import { useState } from "react";
// @mui
import { Card, CardHeader, Button, Grid, Stack, Box, Pagination  } from '@mui/material';
import { useTheme } from '@mui/material/styles';
// component
import ResultWidgetSummary from '../../../components/ResultWidgetSummary';
import ResultEmotions from '../../../components/ResultEmotions';
import ResultViews from '../../../components/ResultViews';
import { default as data } from "../../../_mock/chart.json";

// ----------------------------------------------------------------------

ResultAnalysedAd.propTypes = {
  result: PropTypes.object.isRequired
};

export default function ResultAnalysedAd({result,...other }) {
  const theme = useTheme();
  console.log(result.top_emotion)

  
  return (
    <Card 
      sx={{
        borderRadius: '4px',
        pr: 3
      }}
     {...other}>
        <CardHeader title={result.title+' - '+result.brand} subheader={result.description} />
        <Box sx={{ p: 3, pb: 3 }} >
        <Stack
        direction="row"
        justifyContent="flex-start"
        alignItems="flex-start"
        spacing={2}
        sx={{}}>
          <Stack minWidth={440}>
              <Grid sx={{ pl: 3, pt: 3, pb: 2 }} container  rowSpacing={3} columnSpacing={{ xs: 1, sm: 3, md: 3 }} spacing={2} >
                <ResultWidgetSummary item xs={6} title='Просмотров' total={result.respondents.length} size='h4'></ResultWidgetSummary>
                <ResultWidgetSummary item xs={6} title='Вовлеченность' total={result.engagement*100+'%'} size='h4'></ResultWidgetSummary>
                <ResultWidgetSummary item xs={6} title='Преобладающая эмоция' total={result.top_emotion} size='h6'></ResultWidgetSummary>
                <ResultWidgetSummary item xs={6} title='Эмоциональный оттенок' total={result.shade} size='h6'></ResultWidgetSummary>
              </Grid>
              <ResultEmotions
                  title="Соотношение эмоций"
                  chartData={[
                    { label: 'Злость', value: result.emotions[0] },
                    { label: 'Отвращение', value: result.emotions[1] },
                    { label: 'Страх', value: result.emotions[2] },
                    { label: 'Счастье', value: result.emotions[3] },
                    { label: 'Печаль', value: result.emotions[4] },
                    { label: 'Удивление', value: result.emotions[5] },
                    { label: 'Нейтральность', value: result.emotions[6] },
                  ]}
                  chartColors={[
                    theme.palette.primary.main,
                    '#C12183',
                    '#531065',
                    '#D62072',
                    '#CE93D8',
                    '#EB2F72',
                    '#F48FB1',
                  ]}
              />
          </Stack>
          <ResultViews data={result.respondents} title="Результаты просмотров"/>
        </Stack>
        </Box>       
    </Card>
  );
}
