import { Button, Stack, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "../store";
import { login } from "../store/authSlice";

export default function HomePage() {
  const dispatch = useDispatch();
  const loggedIn = useSelector((s: RootState) => s.auth.loggedIn);

  const handleLogin = () => {
    dispatch(login());
  };

  if (loggedIn) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <Stack
      sx={{
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        px: 2,
      }}
      spacing={2}
    >
      <Typography variant="h4" fontWeight="bold" color="primary">
        Welcome to Coligo 🎓
      </Typography>
      <Typography variant="body1" color="text.secondary" maxWidth="400px">
        Your personalized learning journey starts here. Please log in to
        continue to your dashboard.
      </Typography>
      <Button
        variant="contained"
        size="large"
        sx={{ mt: 2, textTransform: "none", px: 4 }}
        onClick={handleLogin}
      >
        Login
      </Button>
    </Stack>
  );
}
