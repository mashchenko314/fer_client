import * as Yup from 'yup';
import { useState } from 'react';
import { Link as useNavigate } from 'react-router-dom';
import { useFormik, Form, FormikProvider } from 'formik';
// material
import { Stack, TextField, IconButton, InputAdornment } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
// component
import Iconify from '../../../components/Iconify';

import { useAuth } from '../../../hook/useAuth';

// ----------------------------------------------------------------------

export default function LoginForm() {

  const {signin} = useAuth()

  const [showPassword, setShowPassword] = useState(false);

  const LoginSchema = Yup.object().shape({
    email: Yup.string().email('Некорректный адрес.').required('Это обязательное поле.'),
    password: Yup.string().required('Это обязательное поле.'),
  });

  const handleError = () => {
    console.log('error')
    setFieldError('email', 'Неверно введен логин или пароль.')
    setFieldError('password', 'Неверно введен логин или пароль.')
    setSubmitting(false)
  }

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      remember: true,
    },
    validationSchema: LoginSchema,
    onSubmit: (values) => {
      const loginData = {}
      loginData.username = values.email
      loginData.password = values.password
      signin(loginData, handleError)
    },
  });

  const { errors, touched, values, isSubmitting, handleSubmit, getFieldProps, setFieldError, setSubmitting } = formik;

  const handleShowPassword = () => {
    setShowPassword((show) => !show);
  };

  return (
    <FormikProvider value={formik}>
      <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
        <Stack spacing={3}>
          <TextField
            fullWidth
            autoComplete="username"
            type="email"
            label="Email"
            {...getFieldProps('email')}
            error={Boolean(touched.email && errors.email)}
            helperText={touched.email && errors.email}
          />

          <TextField
            fullWidth
            autoComplete="current-password"
            type={showPassword ? 'text' : 'password'}
            label="Пароль"
            {...getFieldProps('password')}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={handleShowPassword} edge="end">
                    <Iconify icon={showPassword ? 'eva:eye-fill' : 'eva:eye-off-fill'} />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            error={Boolean(touched.password && errors.password)}
            helperText={touched.password && errors.password }
          />

          <LoadingButton fullWidth size="large" type="submit" variant="contained" loading={isSubmitting}>
         ВОЙТИ
        </LoadingButton>
        </Stack>

      </Form>
    </FormikProvider>
  );
}
