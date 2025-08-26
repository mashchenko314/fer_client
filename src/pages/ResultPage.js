import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
// @mui
import { useTheme } from '@mui/material/styles';
import { Grid, Container, Typography, Button } from '@mui/material';
// components
import Page from '../components/Page';
// sections
import {
    ResultAnalysedAd,
    
} from '../sections/@dashboard/result';
import { useAuth } from '../hook/useAuth'


import Iconify from '../components/Iconify';


const ResultPage = () => {
    const { token } = useAuth()
    const navigate = useNavigate();
    const {id} = useParams();
    const [result, setResult] = useState({respondents:[], emotions:[]});
    const fetchResult = async () => {
      let response = await fetch(`http://127.0.0.1:8000/api/result/${id}`,
        {
            headers:{ 
              Authorization: `token ${token}`,
            },
        })
    let data = await response.json();
    setResult(data)
    console.log(data)
  };
  
    useEffect(() => {
      console.log(1)
      fetchResult()
      return () => {
        console.log("This will be logged on unmount");
      }
    }, [id]);

    const handleBackClick = (event) => {
      navigate('/dashboard', { replace: true });
    };

    return (
        <Page title="Главная">
      <Container maxWidth="xl">
        <Grid container spacing={3}>
          <Grid item xs={12} md={6} lg={12}>
          <Button onClick={handleBackClick} startIcon={<Iconify icon='eva:arrow-back-fill' color="primary" width={24} height={24} />}>НАЗАД</Button>
            <ResultAnalysedAd
              result={result}
            />
          </Grid>

        </Grid>
        
      </Container>
    </Page>
    )
}

export {ResultPage}