import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Chip from "@mui/material/Chip";

import CloudIcon from "@mui/icons-material/Cloud";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import CloudDoneIcon from "@mui/icons-material/CloudDone";

export default function InfoBox({ newData }) {
  const weatherImage =
    (newData.main === "Clouds" &&
      "https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?q=80&w=1974&auto=format&fit=crop") ||
    (newData.main === "Rain" &&
      "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?q=80&w=1935&auto=format&fit=crop") ||
    (newData.main === "Clear" &&
      "https://images.unsplash.com/photo-1601345459799-245d61f56121?q=80&w=2070&auto=format&fit=crop") ||
    (newData.main === "Haze" &&
      "https://images.unsplash.com/photo-1487621167305-5d248087c724?q=80&w=1974&auto=format&fit=crop") ||
    "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1974&auto=format&fit=crop";

  const weatherIcon =
    (newData.main === "Rain" && <ThunderstormIcon fontSize="large" />) ||
    (newData.main === "Clouds" && <CloudIcon fontSize="large" />) ||
    (newData.main === "Clear" && <CloudDoneIcon fontSize="large" />);

  return (
    <Card
      sx={{
        maxWidth: 500,
        mx: "auto",
        mt: 4,
        borderRadius: 4,
        overflow: "hidden",
        boxShadow: 6,
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: 10,
        },
      }}
    >
      <CardMedia
        component="img"
        height="220"
        image={weatherImage}
        alt="weather"
      />

      <CardContent sx={{ p: 3 }}>
        {/* Header */}
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          mb={2}
        >
          <Box display="flex" alignItems="center" gap={1}>
            {weatherIcon}
            <Typography variant="h5" fontWeight="bold">
              {newData.name}
            </Typography>
          </Box>

          <Chip label={newData.country} color="primary" />
        </Box>

        <Typography
          variant="h3"
          fontWeight="bold"
          textAlign="center"
          mb={1}
        >
          {newData.tepmrature}°C
        </Typography>

        <Typography
          variant="subtitle1"
          textAlign="center"
          color="text.secondary"
          mb={2}
        >
          {newData.description}
        </Typography>

        <Divider sx={{ mb: 2 }} />

        {/* Weather Details */}
        <Box
          display="grid"
          gridTemplateColumns="1fr 1fr"
          gap={2}
          fontSize="15px"
        >
          <Typography>Humidity: {newData.humidity}%</Typography>
          <Typography>Pressure: {newData.pressure} hPa</Typography>

          <Typography>Feels Like: {newData.feels_like}°C</Typography>
          <Typography>Main: {newData.main}</Typography>

          <Typography>Max Temp: {newData.temp_max}°C</Typography>
          <Typography>Min Temp: {newData.temp_min}°C</Typography>

          <Typography>Lon: {newData.lon}</Typography>
          <Typography>Lat: {newData.lat}</Typography>
        </Box>
      </CardContent>
    </Card>
  );
}