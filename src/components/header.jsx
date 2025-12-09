import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

function Header() {
    return (
        <AppBar 
            position="fixed" 
            sx={{
            background: 'linear-gradient(90deg, #33ff99, #2d2dff)'
        }}>
            <Toolbar>

                {/* 左側（FukuNova） */}
                <Typography variant="h6" sx={{ display: 'flex',flexGrow: 1 ,width:"30%"}}>
                    FukuNova
                </Typography>

                {/* 中央タイトル */}
                <Typography
                    variant="h4"
                    sx={{
                        flexGrow: 2,
                        textAlign: 'center',
                        fontWeight: 'bold',
                        width: "30%"
                    }}
                >
                    ふくネージ
                </Typography>

                {/* 右側のメニュー */}
                <Box sx={{ display: 'flex', gap: 1 ,width:"30%" ,margin:"right"}}>
                    <Button color="inherit">ログイン</Button>
                    <Button color="inherit">ログアウト</Button>
                    <Button color="inherit">新規登録</Button>
                </Box>

            </Toolbar>
        </AppBar>
    );
}

export default Header;
