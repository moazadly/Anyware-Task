import { Box, Divider, Grid, Stack, Typography } from "@mui/material";
type MessageProps = {
  name: string;
  className: string;
  desc: string;
  img: string;
};

export default function Message({ name, className, desc, img }: MessageProps) {
  return (
    <Grid container spacing={4} mt={4}>
      <Grid size={2.6}>
        <Stack direction="row" gap="12px" alignItems="center">
          <Box width="64px">
            <img src={img} alt={name} style={{ width: "100%" }} />
          </Box>
          <Stack>
            <Typography>Mr. {name}</Typography>
            <Typography fontSize="14px" color="#aeaeaeff">
              {className}
            </Typography>
          </Stack>
        </Stack>
      </Grid>
      <Grid sx={{ width: "2px" }}>
        <Divider orientation="vertical" sx={{ height: "100%" }} />
      </Grid>
      <Grid size={8}>
        <Typography>{desc}</Typography>
      </Grid>
    </Grid>
  );
}
