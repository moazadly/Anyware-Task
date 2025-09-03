import { Button, Stack, Typography } from "@mui/material";
import userImage from "../assets/userImage.png";
import Message from "./Message";

const messages = [
  {
    name: "Ahmed Mostafa",
    className: "Math 101",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum tempora incidunt suscipit eum debitis amet voluptatum. Amet sapiente adipisci enim corporis architecto dicta non repellendus, quia dolor quisquam, reiciendis harum.",
    img: userImage,
  },
  {
    name: "Sara Soliman",
    className: "Physics 202",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum tempora incidunt suscipit eum debitis amet voluptatum. Amet sapiente adipisci enim corporis architecto dicta non repellendus, quia dolor quisquam, reiciendis harum.",
    img: userImage,
  },
  {
    name: "Omar Hassan",
    className: "Chemistry 303",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum tempora incidunt suscipit eum debitis amet voluptatum. Amet sapiente adipisci enim corporis architecto dicta non repellendus, quia dolor quisquam, reiciendis harum.",
    img: userImage,
  },
  {
    name: "Mona Youssef",
    className: "Biology 404",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum tempora incidunt suscipit eum debitis amet voluptatum. Amet sapiente adipisci enim corporis architecto dicta non repellendus, quia dolor quisquam, reiciendis harum.",
    img: userImage,
  },
];
export default function Announcement() {
  return (
    <Stack bgcolor="white" p={1.5} borderRadius="8px">
      <Stack direction="row" alignItems="start" justifyContent="space-between">
        <Stack>
          <Typography
            fontWeight="bold"
            fontSize="20px"
            color="#505050ff"
            letterSpacing=".025rem"
          >
            Announcements
          </Typography>
          <Typography color="#a1a1a1" fontSize="12px">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </Typography>
        </Stack>
        <Button
          sx={{
            pt: 0,
            textTransform: "none",
            color: "#60b8c3ff",
            fontWeight: "bold",
          }}
        >
          All
        </Button>
      </Stack>
      <Stack mt={4} gap="26px">
        {messages.map((msg, index) => (
          <Message
            key={index}
            name={msg.name}
            className={msg.className}
            desc={msg.desc}
            img={msg.img}
          />
        ))}
      </Stack>
    </Stack>
  );
}
