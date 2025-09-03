// Sidebar.tsx (updated)
import BookIcon from "@mui/icons-material/Book";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CampaignIcon from "@mui/icons-material/Campaign";
import EmailIcon from "@mui/icons-material/Email";
import HomeIcon from "@mui/icons-material/Home";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import SchoolIcon from "@mui/icons-material/School";
import SearchIcon from "@mui/icons-material/Search";
import {
  Avatar,
  Badge,
  Button,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import MuiAppBar, {
  type AppBarProps as MuiAppBarProps,
} from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import MuiDrawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import {
  styled,
  useTheme,
  type CSSObject,
  type Theme,
} from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import * as React from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import userImage from "../assets/userImage.png";
import { logout } from "../store/authSlice";
import "./Sidebar.css";

const drawerWidth = 240;

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

interface AppBarProps extends MuiAppBarProps {
  open?: boolean;
}

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})<AppBarProps>(({ theme, open }) => ({
  // Remove the higher z-index that was causing overlap
  zIndex: theme.zIndex.drawer - 1,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  // Add left margin to account for drawer width
  marginLeft: open ? drawerWidth : `calc(${theme.spacing(7)} + 1px)`,
  width: open
    ? `calc(100% - ${drawerWidth}px)`
    : `calc(100% - ${theme.spacing(7)} - 1px)`,
  [theme.breakpoints.up("sm")]: {
    marginLeft: open ? drawerWidth : `calc(${theme.spacing(8)} + 1px)`,
    width: open
      ? `calc(100% - ${drawerWidth}px)`
      : `calc(100% - ${theme.spacing(8)} - 1px)`,
  },
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  variants: [
    {
      props: ({ open }: any) => open,
      style: {
        ...openedMixin(theme),
        "& .MuiDrawer-paper": openedMixin(theme),
      },
    },
    {
      props: ({ open }: any) => !open,
      style: {
        ...closedMixin(theme),
        "& .MuiDrawer-paper": closedMixin(theme),
      },
    },
  ],
}));

interface MiniDrawerProps {
  children: React.ReactNode;
}

const LINKS = [
  {
    text: "Dashboard",
    href: "dashboard",
    icon: <HomeIcon />,
  },
  {
    text: "Schedule",
    href: "schedule",
    icon: <CalendarMonthIcon />,
  },
  {
    text: "Courses",
    href: "courses",
    icon: <BookIcon />,
  },
  {
    text: "Gradebook",
    href: "gradebook",
    icon: <SchoolIcon />,
  },

  {
    text: "Performance",
    href: "performance",
    icon: <QueryStatsIcon />,
  },
  {
    text: "Announcement",
    href: "announcement",
    icon: <CampaignIcon />,
  },
];

export default function Sidebar({ children }: MiniDrawerProps) {
  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(logout());
  };
  const [active, setActive] = React.useState("Dashboard");
  const theme = useTheme();
  const isMdDown = useMediaQuery(theme.breakpoints.down("md"));

  const [open, setOpen] = React.useState(!isMdDown);

  React.useEffect(() => {
    setOpen(!isMdDown);
  }, [isMdDown]);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const menuOpen = Boolean(anchorEl);
  const handleMenuOpen = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/* Header part */}
      <AppBar
        elevation={0}
        open={open}
        sx={{
          bgcolor: "white",
          minHeight: "88px",
          pl: { xs: "16px", md: "80px" },
          pr: "26px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          my="auto"
          sx={{ width: "100%", maxWidth: "1400px" }}
        >
          <Typography color="#808885ff" fontWeight="bold" fontSize="24px">
            Welcome Moaz,
          </Typography>

          <Stack direction="row" alignItems="center" gap="16px">
            <TextField
              placeholder="Search"
              variant="outlined"
              sx={{
                display: { xs: "none", sm: "block" },
                "& .MuiOutlinedInput-root": {
                  borderRadius: "22px",
                  "& fieldset": {
                    borderColor: "#e6e6e6",
                    borderWidth: "2px",
                  },
                  "&:hover fieldset": {
                    borderColor: "#e6e6e6",
                    borderWidth: "2px",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#e6e6e6",
                    borderWidth: "2px",
                  },
                },
              }}
              size="small"
              InputProps={{
                startAdornment: (
                  <SearchIcon color="action" sx={{ mr: "8px" }} />
                ),
              }}
            />

            {!isMdDown ? (
              <>
                <Box position={"relative"}>
                  <div
                    style={{
                      backgroundColor: "#1976d2",
                      position: "absolute",
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontSize: "12px",
                      boxShadow: "0 0 0 2px white",
                      right: "-10px",
                    }}
                  >
                    4
                  </div>
                  <NotificationsIcon
                    sx={{ color: "#1976d2", fontSize: "34px" }}
                  />
                </Box>
                <Box position={"relative"}>
                  <div
                    style={{
                      backgroundColor: "#1976d2",
                      position: "absolute",
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontSize: "12px",
                      boxShadow: "0 0 0 2px white",
                      right: "-10px",
                    }}
                  >
                    4
                  </div>

                  <EmailIcon sx={{ color: "#1976d2", fontSize: "34px" }} />
                </Box>
                <Box width="40px">
                  <img src={userImage} alt="" style={{ width: "100%" }} />
                </Box>
                <Button
                  variant="text"
                  sx={{ color: "red", fontWeight: "bold", fontSize: "16px" }}
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            ) : (
              // small screens: show single burger icon that opens a Menu
              <>
                <IconButton
                  aria-controls={menuOpen ? "appbar-menu" : undefined}
                  aria-haspopup="true"
                  aria-expanded={menuOpen ? "true" : undefined}
                  onClick={handleMenuOpen}
                  size="large"
                >
                  <MenuIcon />
                </IconButton>

                <Menu
                  id="appbar-menu"
                  anchorEl={anchorEl}
                  open={menuOpen}
                  onClose={handleMenuClose}
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                  }}
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                >
                  <MenuItem onClick={handleMenuClose}>
                    <ListItemIcon>
                      <Badge badgeContent={4} color="primary">
                        <NotificationsIcon />
                      </Badge>
                    </ListItemIcon>
                    <ListItemText>Notifications</ListItemText>
                  </MenuItem>

                  <MenuItem onClick={handleMenuClose}>
                    <ListItemIcon>
                      <Badge badgeContent={4} color="primary">
                        <EmailIcon />
                      </Badge>
                    </ListItemIcon>
                    <ListItemText>Messages</ListItemText>
                  </MenuItem>

                  <Divider />

                  <MenuItem onClick={handleMenuClose}>
                    <ListItemIcon>
                      <Avatar src={userImage} sx={{ width: 32, height: 32 }} />
                    </ListItemIcon>
                    <ListItemText>Moaz</ListItemText>
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={handleMenuClose}>
                    <Button
                      variant="text"
                      sx={{
                        color: "red",
                        fontWeight: "bold",
                        fontSize: "16px",
                      }}
                      onClick={handleLogout}
                    >
                      Logout
                    </Button>
                  </MenuItem>
                </Menu>
              </>
            )}
          </Stack>
        </Stack>
      </AppBar>
      {/* Sidebar Links */}
      <Drawer
        variant="permanent"
        open={open}
        sx={{
          "& .MuiDrawer-paper": {
            background: "linear-gradient(to bottom, #0d47a1, #1976d2, #42a5f5)",
            color: "white",
          },
        }}
      >
        <DrawerHeader sx={{ mx: "auto" }}>
          <Typography
            variant="h1"
            fontSize="26px"
            mb={6}
            mt={2}
            sx={{ display: { xs: "none", md: "block" } }}
          >
            Coligo
          </Typography>
        </DrawerHeader>
        <List>
          {LINKS.map((link) => (
            <Link
              key={link.text}
              to={link.href}
              style={{ textDecoration: "none", color: "inherit" }}
              onClick={() => setActive(link.text)}
            >
              <ListItem
                disablePadding
                sx={{
                  display: "block",
                  mt: "24px",
                  ...(link.text === active && {
                    bgcolor: "white",
                    color: "#42a5f5",
                  }),
                  transition: "all 0.3s ease",
                  "&:hover": {
                    bgcolor: "white",
                    color: "#42a5f5",
                    "& .MuiListItemIcon-root": {
                      color: "#1976d2",
                    },
                  },
                }}
              >
                <ListItemButton
                  sx={[
                    {
                      minHeight: 48,
                      p: "18px",
                    },
                    open
                      ? {
                          justifyContent: "initial",
                        }
                      : {
                          justifyContent: "center",
                        },
                  ]}
                >
                  <ListItemIcon
                    sx={[
                      {
                        minWidth: 0,
                        justifyContent: "center",
                        color: link.text === active ? "#1976d2" : "white",
                      },
                      open
                        ? {
                            mr: 3,
                          }
                        : {
                            mr: "auto",
                          },
                    ]}
                  >
                    {React.cloneElement(link.icon, { sx: { fontSize: 30 } })}
                  </ListItemIcon>
                  <ListItemText
                    primaryTypographyProps={{ fontWeight: 600 }}
                    primary={link.text}
                    sx={[
                      open
                        ? {
                            opacity: 1,
                          }
                        : {
                            opacity: 0,
                          },
                    ]}
                  />
                </ListItemButton>
              </ListItem>
            </Link>
          ))}
        </List>
      </Drawer>
      {/*Body*/}
      <Box component="main" sx={{ bgcolor: "#e6e6e6", flexGrow: 1 }}>
        <DrawerHeader />
        <Box p={"26px"}>{children}</Box>
      </Box>
    </Box>
  );
}
