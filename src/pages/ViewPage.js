import React, {useEffect, useRef} from 'react';
import { useNavigate, useParams } from 'react-router-dom';
// @mui
import { styled } from '@mui/material/styles';
import { TextField, Container, Typography, Stack, Button } from '@mui/material';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import LoadingButton from '@mui/lab/LoadingButton';
// hooks
import useResponsive from '../hook/useResponsive';
// components
import Page from '../components/Page';
// sections
import view from '../static/view.png'

import { useReactMediaRecorder } from "react-media-recorder";



// ----------------------------------------------------------------------
const TypographyStyle = styled(Typography)(({ theme }) => ({
    background: "-webkit-linear-gradient(0deg, #E91E63 0%, #8E24AA 30%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
}));


const RootStyle = styled('div')(({ theme }) => ({
  [theme.breakpoints.up('md')]: {
    display: 'flex',
    backgroundImage: `url(${view})`,
    backgroundSize: "cover",
    backgroundPosition: 'bottom',
  },
}));

const ContentStyle = styled('div')(({ theme }) => ({
  minWidth: 1400,
  marginTop: 'auto',
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  padding: theme.spacing(8, 0),
}));

// ----------------------------------------------------------------------

export default function ViewPage() {

  const smUp = useResponsive('up', 'sm');

  const mdUp = useResponsive('up', 'md');

  const {url} = useParams();
  const [videoUrl, setVideoUrl] = React.useState();
  const [isSubmitting, seIsSubmitting] = React.useState(false);
  const [screensaverUrl, setScreensaverUrl] = React.useState();
  const [checked, setChecked] = React.useState(false);
  const [disabled, setDisabled] = React.useState(false);
  const [id, setId] = React.useState();
  const [name, setName] = React.useState();
  const [disabledStartButton, setStartDisabledButton] = React.useState(false);
  const [disabledeEndButton, setEndDisabledButton] = React.useState(true);
  const navigate = useNavigate();

  const { status, startRecording, stopRecording, mediaBlobUrl } =
    useReactMediaRecorder({ video: true, audio: false });

  const webRef = useRef(null);
  const vidRef = React.createRef()

  useEffect(() => {
    getVideo();
  }, [webRef]);

  useEffect(() =>{
    fetch(`http://127.0.0.1:8000/api/watch/${url}`,{
    })
        .then(res => res.json())
        .then(data => {
          setScreensaverUrl(data.screensaver)
          setVideoUrl(data.video)
          setId(data.id)
        })
        .catch(() =>  navigate('/404', { replace: true }) )
  }, [])

  const getVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: { width: 400 } })
      .then(stream => {
        let video = webRef.current;
        video.srcObject = stream;
        video.play();
      })
      .catch(err => {
        console.error("error:", err);
      });
  };

  const handleChange = (event) => {
    setChecked(event.target.checked);
  };

  const handleStartView = () => {
    setDisabled(true)
    vidRef.current.play()
    startRecording()
    setStartDisabledButton(true)
  };
  const handleEnded = () => {
      stopRecording()
      setEndDisabledButton(false)
  };

  const handleChangeName = (event) => {
    setName(event.target.value);
  };

  const handleEndView = async () => {
    seIsSubmitting(true)
    let blob = await fetch(mediaBlobUrl).then(r => r.blob())
    var record = new File([blob], 'record')
    let formData = new FormData()
    formData.append('advertisement', id)
    formData.append('name', name)
    formData.append('record', record)
    console.log(formData)
    let response = await fetch(`http://127.0.0.1:8000/api/respondents/`,
        {
            method: 'POST',
            body: formData
        })
    let data = await response.json();
    if (response.status === 400) {
          console.log(data)
    }
    if (response.status === 201) {
          seIsSubmitting(false)
          navigate('/watch/success', { replace: true });
    }   
};



  return (
    <Page title="Просмотр">
      <RootStyle>
        <Container sx={{marginLeft: 10}} maxWidth="sm">
          <ContentStyle>
            <TypographyStyle sx={{ mb: 3 }} variant="h3" gutterBottom>
              Просмотр рекламы
            </TypographyStyle>
            <Typography sx={{ color: 'text.secondary', mb: 2 }}>Перед началом просмотра введите свое имя и убедитесь, что вас хорошо видно. По окончании рекламы нажмите на кнопку "Завершить просмотр".</Typography>
            <Stack
            direction="row"
            justifyContent="flex-start"
            alignItems="flex-start"
            spacing={2}
            sx={{}}>
                <div style={{maxWidth: 400}}>
                    <TextField
                    sx={{ mb: 5, width: 400, height: 30}}
                    disabled={disabled}
                    value={name}
                    onChange={handleChangeName}
                    autoComplete="respondent"
                    type="respondent"
                    label="Имя"/>
                    <video ref={webRef} />
                    <FormControlLabel disabled={disabled} sx={{ mt: 2}} control={<Checkbox checked={checked} onChange={handleChange} />} label="Даю согласие на осуществление записи и дальнейшую ее обработку" />
                    <Button disabled={disabledStartButton||(!checked)} sx={{ mt: 2, width: 400}} size="large" variant="contained" onClick={handleStartView}>НАЧАТЬ ПРОСМОТР</Button>
                    <LoadingButton loading={isSubmitting} disabled={disabledeEndButton} sx={{ mt: 2, width: 400}} size="large" variant="contained" onClick={handleEndView}>ЗАВЕРШИТЬ ПРОСМОТР</LoadingButton>
                </div>
                <video src={videoUrl} ref={vidRef} width="1000" preload="auto" autobuffer={true} onEnded={handleEnded}>
                </video>
            </Stack>
          </ContentStyle>
        </Container>
      </RootStyle>
    </Page>
  );
}
