import { useState, useEffect } from "react";
import {
  Group,
  Burger,
  Drawer,
  ScrollArea,
  Button,
  Divider,
  Text,
  Anchor,
  rem,
  Menu,
  Avatar,
  UnstyledButton,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconChevronDown,
  IconUserEdit,
  IconBug,
  IconLogout,
  IconGauge,
  IconUsers,
} from "@tabler/icons-react";

export default function Navbar() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const [userMenuOpened, setUserMenuOpened] = useState(false);
  const [adminProfile, setAdminProfile] = useState({
    name: "",
    email: "",
    profilePicture: null,
  });

  // 🔥 Ambil data profil admin berdasarkan adminId login
  useEffect(() => {
    const adminId = localStorage.getItem("currentAdminId");

    if (!adminId) return;

    const fetchProfile = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/admin/profile/${adminId}`
        );
        const data = await res.json();

        if (data?.data) {
          setAdminProfile({
            name: data.data.name || "Admin",
            email: data.data.email || "",
            profilePicture: data.data.profilePicture || null,
          });

          localStorage.setItem("adminProfile", JSON.stringify(data.data));
        }
      } catch (error) {
        console.error("Gagal mengambil profil:", error);
      }
    };

    fetchProfile();
  }, []);

  // 🔥 Menu utama
  const primaryLinks = [
    { label: "Admin", href: "/dashboard", icon: IconGauge },
    { label: "Display", href: "/display", icon: IconUsers },
  ];

  // 🔥 Menu Profil Admin
  const profileMenuItems = [
    { label: "Edit Profil", href: "/edit-profile", icon: IconUserEdit },
    { label: "Laporan Pengaduan Masalah", href: "/website-report", icon: IconBug },
    { label: "Komentar & Saran", href: "/admin-komentar", icon: IconUsers },
    {
      label: "Logout",
      href: "/",
      icon: IconLogout,
      color: "red",
      onClick: () => {
        localStorage.removeItem("token");
        localStorage.removeItem("currentAdminId");
        localStorage.removeItem("adminProfile");
        window.location.href = "/";
      },
    },
  ];

  const userProfileMenu = (
    <Menu
      width={220}
      position="bottom-end"
      transitionProps={{ transition: "pop-top-right" }}
      onClose={() => setUserMenuOpened(false)}
      onOpen={() => setUserMenuOpened(true)}
      withinPortal
    >
      <Menu.Target>
        <UnstyledButton
          style={{
            color: "#fff",
            height: rem(60),
            padding: "0 15px",
            display: "flex",
            alignItems: "center",
            backgroundColor: userMenuOpened
              ? "rgba(255, 255, 255, 0.1)"
              : "transparent",
          }}
        >
          <Group gap={7}>
            <Text fw={500} size="sm">
              Halo, {adminProfile.name?.split(" ")[0] || "Admin"}
            </Text>

            <Avatar
              src={adminProfile.profilePicture}
              alt={adminProfile.name}
              radius="xl"
              size={30}
              color="cyan"
            >
              {adminProfile.name
                ? adminProfile.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()
                : "A"}
            </Avatar>

            <IconChevronDown style={{ width: 12, height: 12 }} stroke={1.5} />
          </Group>
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown>
        {profileMenuItems.map((item) => (
          <Menu.Item
            key={item.label}
            leftSection={<item.icon size={16} />}
            component="a"
            href={item.href}
            color={item.color}
            onClick={item.onClick}
          >
            {item.label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        backgroundColor: "#697b96ff",
        borderBottom: "1px solid #697b96ff",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 1.5rem",
          maxWidth: "1400px",
          margin: "auto",
          height: rem(60),
        }}
      >
        <Text fw={600} size="lg" c="white">
          Sistem Informasi TTE Kabupaten Indramayu
        </Text>

        {/* Desktop Navigation */}
        <Group gap={0} visibleFrom="sm">
          {primaryLinks.map((item) => (
            <Anchor
              key={item.label}
              href={item.href}
              style={{
                color: "#fff",
                padding: "0 15px",
                fontWeight: 500,
                height: rem(60),
                display: "flex",
                alignItems: "center",
              }}
            >
              {item.label}
            </Anchor>
          ))}

          <Divider orientation="vertical" h="80%" color="rgba(255,255,255,0.2)" />

          {userProfileMenu}
        </Group>

        {/* Mobile Navigation */}
        <Burger opened={opened} onClick={toggle} color="white" hiddenFrom="sm" />
      </div>

      {/* Drawer Mobile */}
      <Drawer opened={opened} onClose={close} size="75%" padding="md" hiddenFrom="sm">
        <ScrollArea h={`calc(100vh - ${rem(60)})`}>
          <Divider my="sm" />

          {primaryLinks.map((link) => (
            <Anchor
              key={link.label}
              href={link.href}
              onClick={close}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 15px",
                gap: 10,
                fontWeight: 500,
                color: "#1c1c1c",
                textDecoration: "none",
              }}
            >
              <link.icon size={18} />
              {link.label}
            </Anchor>
          ))}

          <Divider my="sm" />

          <Text size="sm" c="dimmed" px="md" mb="xs">
            Profil Pengguna
          </Text>

          {profileMenuItems.map((item) => (
            <Button
              key={item.label}
              fullWidth
              variant="subtle"
              color={item.color || "dark"}
              justify="flex-start"
              leftSection={<item.icon size={18} />}
              component="a"
              href={item.href}
              onClick={item.onClick}
              style={{ marginBottom: 5 }}
            >
              {item.label}
            </Button>
          ))}
        </ScrollArea>
      </Drawer>
    </header>
  );
}
