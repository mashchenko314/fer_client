import * as React from 'react';
import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import LoadingButton from '@mui/lab/LoadingButton';
import { Stack, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useAuth } from '../hook/useAuth'

FormDialog.propTypes = {
    open: PropTypes.bool.isRequired,
    setOpen: PropTypes.func.isRequired,
    onUpdate: PropTypes.func.isRequired,
  };

export default function FormDialog({ open, setOpen, onUpdate}) {
  const { token } = useAuth()
  const [isSubmitting, seIsSubmitting] = React.useState(false);
  const [video, setVideo] = React.useState('Файл не выбран');
  const [screensaver, setScreensaver] = React.useState('Файл не выбран');
  const [brand, setBrand] = React.useState(undefined);
  const [title, seTitle] = React.useState(undefined);
  const [description, setDescription] = React.useState(undefined);

  const imgRef = React.createRef();
  const videoRef = React.createRef();


  const handleSubmit = async () => {
    let formData = new FormData()
    formData.append('title', title)
    formData.append('brand', brand)
    formData.append('description', description)
    formData.append('video', videoRef.current.files[0])
    formData.append('screensaver', imgRef.current.files[0])
    console.log(formData)
    seIsSubmitting(true)
    let response = await fetch(`http://127.0.0.1:8000/api/advertisements/`,
        {
            method: 'POST',
            headers:{ 
              Authorization: `token ${token}`,
            },
            body: formData
        })
        let data = await response.json();
        if (response.status === 400) {
          console.log(data)
        }
        if (response.status === 201) {
          seIsSubmitting(false)
          onUpdate(true)
          handleClose()
        }   
  }

  const handleChangeTitle = (event) => {
    seTitle(event.target.value);
  };

  const handleChangeBrand = (event) => {
    setBrand(event.target.value);
  };

  const handleChangeDescription = (event) => {
    setDescription(event.target.value);
  };

  const handleVideoSelect = (event) => {
    if (event.target.files.length!==0){
      setVideo(event.target.files[0].name)
    }
  }

  const handleImgSelect = (event) => {
    if (event.target.files.length!==0){
      setScreensaver(event.target.files[0].name)
      console.log(event.target.files[0].name)
    }
  }
  const handleClose = () => {
    setOpen(false)
    setVideo('Файл не выбран')
    setScreensaver('Файл не выбран')
    setBrand(undefined)
    seTitle(undefined)
    setDescription(undefined)
    seIsSubmitting(false)
  };

 
  return (
      <Dialog  open={open} onClose={handleClose}>
        <DialogTitle>Добавление рекламы</DialogTitle>
        <DialogContent>
        <Stack spacing={5}>
          <TextField
              sx={{ mt: 1, width: 384, height: 30}}
              size="medium"
              autoComplete="name"
              type="name"
              label="Название"
              onChange={handleChangeTitle}
              value={title}
            />
          <TextField
              sx={{ mt: 5, width: 384, height: 30}}
              autoComplete="brand"
              type="brand"
              label="Бренд"
              onChange={handleChangeBrand}
              value={brand}
            />
          <TextField
              sx={{mt: 5, width: 384, height: 30}}
              autoComplete="description"
              type="description"
              label="Описание"
              onChange={handleChangeDescription}
              value={description}
            />
          
        </Stack>
        <Stack
              sx={{mt: 5}}
              direction="row"
              justifyContent="flex-start"
              alignItems="center">
                <input
                  ref={videoRef}
                  type="file"
                  accept="video/*"
                  style={{ display: 'none' }}
                  id="outlined-button-file-video"
                  onChange={handleVideoSelect}
                  />

                <label htmlFor="outlined-button-file-video">
                  <Button variant="outlined" component="span">
                     ЗАГРУЗИТЬ РЕКЛАМУ
                  </Button>
                </label>
                <Typography sx={{pl: 1}}>{video}</Typography>
          </Stack>
          <Stack
              sx={{mt: 2}}
              direction="row"
              justifyContent="flex-start"
              alignItems="center">
                <input
                  ref={imgRef}
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  id="outlined-button-file-img"
                  onChange={handleImgSelect}
                  />

                <label htmlFor="outlined-button-file-img">
                  <Button variant="outlined" component="span">
                     ЗАГРУЗИТЬ ЗАСТАВКУ
                  </Button>
                </label>
                <Typography sx={{pl: 1}}>{screensaver}</Typography>
          </Stack>  
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>ОТМЕНИТЬ</Button>
          <LoadingButton loading={isSubmitting} disabled={(title && brand && description && (video!=='Файл не выбран') && (screensaver!=='Файл не выбран'))?false:true} type="submit" variant="contained" onClick={handleSubmit}>ДОБАВИТЬ</LoadingButton>
        </DialogActions>
      </Dialog>
  );
}