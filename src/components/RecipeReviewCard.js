import * as React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Iconify from '../components/Iconify';
import { Stack } from '@mui/material';
import LinkPopover from './LinkPopover'
import LoadingButton from '@mui/lab/LoadingButton';
import { useAuth } from '../hook/useAuth'

RecipeReviewCard.propTypes = {
  id:PropTypes.number.isRequired,
  brand: PropTypes.string,
  description: PropTypes.string,
  name: PropTypes.string.isRequired,
  views: PropTypes.number.isRequired,
  screensaver: PropTypes.string.isRequired,
  url: PropTypes.string.isRequired,
  isAvailable: PropTypes.bool.isRequired,
  isAnalyzed: PropTypes.bool.isRequired,
  onUpdate: PropTypes.func.isRequired,
};

export default function RecipeReviewCard({ id, name, brand, views, description, screensaver, url, isAvailable, isAnalyzed, onUpdate, ...other }) {
  const { token } = useAuth()
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [isResult, setIsResult] = React.useState(isAnalyzed);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const handleAnalysisClick = async () => {
    setIsSubmitting(true)
    let response = await fetch(`http://127.0.0.1:8000/api/analyze/${id}`,
        {
            headers:{ 
              Authorization: `token ${token}`,
            },
        })
    let data = await response.json();
    if (response.status === 200){
      setIsSubmitting(false)
      setIsResult(true)
    }
    console.log(data)
  };
  
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDelete = async () => {
    let response = await fetch(`http://127.0.0.1:8000/api/advertisements/${id}/`,
        {
            method: 'DELETE',
            headers:{ 
              Authorization: `token ${token}`,
            },
        })
        if (response.status === 400) {
          console.log(response)
        }
        if (response.status === 204) {
          onUpdate(true)
        }   
  }

  const handleResult =  () => {
    navigate(`/dashboard/${id}`, {replace: true});
  }



  const open = Boolean(anchorEl);
  const idD = open ? 'simple-popover' : undefined;

  return (
    <Card sx={{borderRadius: '4px',  boxShadow: 0, border: '1.5px solid', borderColor: '#E7EDF3', maxWidth: 424 }}>
      <CardHeader
        action={
          <Stack 
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            spacing={0.5}>
              <Typography variant="body2" color="text.secondary">{views}</Typography>
              <Iconify icon='eva:eye-fill' color="text.secondary" width={24} height={24} />
              <IconButton aria-describedby={idD} aria-label="share" onClick={handleClick} >
                <Iconify icon='eva:share-fill' width={24} height={24} />
              </IconButton>
              <LinkPopover anchorEl={anchorEl} handleClose={handleClose} id={id} url={url} isAvailable={isAvailable}/>
          </Stack>
          }
        title={name}
        subheader={brand}
          />
      <CardMedia
        sx={{mt: 1}}
        component="img"
        height="168"
        image={screensaver}
        alt="Paella dish"
      />
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </CardContent>
      <CardActions>
        <Button sx={{pl: 2}} onClick={handleDelete} >УДАЛИТЬ</Button>
        <LoadingButton sx={{display: isResult?'none':'', mr:3}} disabled={views===0?true:false} loading={isSubmitting} onClick={handleAnalysisClick} >АНАЛИЗИРОВАТЬ</LoadingButton>
        <Button sx={{display: isResult?'':'none'}} variant="contained" onClick={handleResult} >РЕЗУЛЬТАТ АНАЛИЗА</Button>
        <Typography variant='caption' sx={{display: isSubmitting?'':'none', maxWidth: 50}}>Анализ займет 10 минут. Не выключайте приложение.</Typography>
      </CardActions>
    </Card>
  );
}