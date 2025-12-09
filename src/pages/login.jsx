import Header from '../components/header.jsx';
import { useState } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';
import { usePostLogin } from '../hooks/usePostLogin.jsx';
function Login() {
  const [id, setId] = useState("");
  const [pass, setPass] = useState("");

  return (
    <>
      <Header />

      <Box
        sx={{
          maxWidth: 400,
          mx: "auto",
          mt: 4,
          display: "flex",
          flexDirection: "column",
          gap: 2
        }}
      >
        <Typography variant="h6">ユーザーIDを入力してください</Typography>
        <TextField
          label="ユーザーID"
          variant="outlined"
          value={id}
          onChange={(e) => setId(e.target.value)}
          fullWidth
        />

        <Typography variant="h6">パスワードを入力してください</Typography>
        <TextField
          label="パスワード"
          type="password"
          variant="outlined"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          fullWidth
        />

        <Button 
          variant="contained"
          color="primary"
          onChange={() => usePostLogin(id,pass)}
        >
          ログイン
        </Button>
      </Box>
    </>
  );
}

export default Login;
