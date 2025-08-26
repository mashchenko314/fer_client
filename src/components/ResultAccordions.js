import * as React from 'react';
import PropTypes from 'prop-types';
import { usePapaParse } from 'react-papaparse';
import { useTheme } from '@mui/material/styles';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Iconify from './Iconify';
import ResultLineChart from './ResultLineChart';


ResultAccordions.propTypes = {
  data: PropTypes.array.isRequired,
};

export default function ResultAccordions({ data }) {
  const theme = useTheme();
  const [expanded, setExpanded] = React.useState(false);
  const [angry, setAngry] = React.useState([]);
  const [disgust, setDisgust] = React.useState([]);
  const [fear, setFear] = React.useState([]);
  const [happy, setHappy] = React.useState([]);
  const [neutral, setNeutral] = React.useState([]);
  const [sad, setSad] = React.useState([]);
  const [surprise, setSurprise] = React.useState([]);
  const [labels, setLabels] = React.useState([]);
  const { readRemoteFile } = usePapaParse();

  const handleReadRemoteFile = () => {
    readRemoteFile(data[0].file, {
      complete: (results) => {
        console.log(results.data)
        let angry = []
        let disgust = []
        let fear = []
        let happy = []
        let neutral = []
        let sad = []
        let surprise = []
        results.data.map((v, index) => {
          if((index!=0) && (index%10 == 0) || (index == 1)){
            angry.push(v[0])
            disgust.push(v[2])
            fear.push(v[3])
            happy.push(v[4])
            neutral.push(v[5])
            sad.push(v[6])
            surprise.push(v[7])
            labels.push((((index-1)*0.03).toFixed(2)).toString())
          }
        })
        setAngry(angry)
        setDisgust(disgust)
        setFear(fear)
        setHappy(happy)
        setNeutral(neutral)
        setSad(sad)
        setSurprise(surprise)
        console.log(angry)
      }
    });
  };
 

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <div>
      {data.map((v, index) => (
        <Accordion key={index} expanded={expanded === 'panel'+index} onChange={handleChange('panel'+index)}>
        <AccordionSummary
          expandIcon={<Iconify icon='eva:arrow-ios-downward-fill' color="text.secondary" width={24} height={24} />}
          aria-controls={"panelbh-content"+index}
          id={"panelbh-header"+index}
        >
          <Typography sx={{ width: '33%', flexShrink: 0 }}>
            {v.name}
          </Typography>
          <Typography sx={{ color: 'text.secondary' }}>Преобладающая эмоция: {v.top_emotion}</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Button onClick={handleReadRemoteFile}>ОТОБРАЗИТЬ ДАННЫЕ</Button>
            <ResultLineChart
              chartLabels={labels}
              chartColors={[
                theme.palette.primary.main,
                '#C12183',
                '#531065',
                '#D62072',
                '#CE93D8',
                '#EB2F72',
                '#F48FB1',
              ]}
              chartData={[
                {
                  name: 'Злость',
                  type: 'line',
                  fill: 'solid',
                  data: angry,
                },
                {
                  name: 'Отвращение',
                  type: 'line',
                  fill: 'solid',
                  data: disgust,
                },
                {
                  name: 'Страх',
                  type: 'line',
                  fill: 'solid',
                  data: fear,
                },
                {
                  name: 'Счастье',
                  type: 'line',
                  fill: 'solid',
                  data: happy,
                },
                {
                  name: 'Печаль',
                  type: 'line',
                  fill: 'solid',
                  data: sad,
                },
                {
                  name: 'Удивление',
                  type: 'line',
                  fill: 'solid',
                  data: surprise,
                },
                {
                  name: 'Нейтральность',
                  type: 'line',
                  fill: 'solid',
                  data: neutral,
                },
              ]}
            />
          
        </AccordionDetails>
      </Accordion>
          ))}
    </div>
  );
}
