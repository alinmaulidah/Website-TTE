import {
  Container,
  Grid,
  Text,
  Button,
  Group,
  Card,
  Stack,
  Badge,
  Box,
  Affix,
  Transition,
  ActionIcon,
  useMantineTheme,
  Divider,
  ThemeIcon,
} from "@mantine/core";

import {
  IconUser,
  IconChecklist,
  IconDeviceLaptop,
  IconLock,
  IconWorld,
  IconSearch,
  IconFileDescription,
  IconHelp,
  IconMessage,
  IconCalendarEvent,
  IconServer, 
  IconShieldLock, 
  IconChevronRight, 
} from "@tabler/icons-react";

import { useNavigate } from "react-router-dom";

export default function MainPage() {
  const theme = useMantineTheme();
  const navigate = useNavigate();

  const primaryColor = theme.colors.blue[6];
  const softBg = theme.colors.blue[0];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const pengumuman = [
    {
      title: "Maintenance Sistem TTE",
      date: "Hari Ini",
      icon: <IconCalendarEvent size={18} color={primaryColor} />,
      detail: "Akan ada pemeliharaan sistem malam ini pukul 23:00 WIB.",
      color: "red",
      id: "maintenance-tte", 
    },
    {
      title: "Peningkatan Keamanan Data",
      date: "15 Jan, 2025",
      icon: <IconShieldLock size={18} color={primaryColor} />,
      detail: "Pembaruan protokol keamanan demi menjaga integritas data.",
      color: "green",
      id: "peningkatan-keamanan", 
    },
    {
      title: "Migrasi Server Indramayu",
      date: "10 Des, 2024",
      icon: <IconServer size={18} color={primaryColor} />,
      detail: "Persiapan migrasi ke server baru untuk peningkatan performa.",
      color: "yellow",
      id: "migrasi-server", 
    },
  ];

  const panduan = [
    {
      icon: <IconUser size={20} stroke={2.5} color="white" />,
      title: "1. Tanpa harus daftar akun",
      desc: "Lanjutkan langsung ke form pengaduan tanpa perlu registrasi terlebih dahulu.",
    },
    {
      icon: <IconFileDescription size={20} stroke={2.5} color="white" />,
      title: "2. Isi Form Pengaduan",
      desc: "Tuliskan detail kendala TTE yang Anda alami beserta informasi pendukung.",
    },
    {
      icon: <IconChecklist size={20} stroke={2.5} color="white" />,
      title: "3. Salin Ticket code Anda",
      desc: "Setelah berhasil submit, simpan kode tiket untuk pelacakan selanjutnya.",
    },
    {
      icon: <IconSearch size={20} stroke={2.5} color="white" />,
      title: "4. Pantau Status",
      desc: "Lacak perkembangan pengaduan Anda secara real-time hingga selesai.",
    },
  ];

  const benefits = [
    {
      icon: <IconLock size={20} color={theme.colors.green[6]} />,
      title: "Keamanan Berlapis",
      desc: "Setiap data dan laporan dijaga dengan enkripsi tertinggi.",
    },
    {
      icon: <IconDeviceLaptop size={20} color={theme.colors.indigo[6]} />,
      title: "Proses Cepat & Responsif",
      desc: "Tim teknis sigap menanggapi laporan Anda dalam waktu singkat.",
    },
    {
      icon: <IconWorld size={20} color={theme.colors.teal[6]} />,
      title: "Terintegrasi Nasional",
      desc: "Sistem terhubung dengan pusat data nasional untuk validitas TTE.",
    },
  ];

  return (
    <Box>
      {/* NAVBAR */}
      <Box
        style={{
          position: "sticky",
          top: 0,
          background: "white",
          borderBottom: `1px solid ${theme.colors.gray[2]}`,
          zIndex: 999,
        }}
      >
        <Container size="xl" py="xs">
          <Group justify="space-between">
            <Group spacing="xs">
              {/* Logo/Nama Aplikasi */}
              <Text fw={900} fz="xl" style={{ color: primaryColor }}>
                TTE-HelpDesk
              </Text>
              <Badge variant="dot" color="blue" size="lg">
                INDRAMAYU
              </Badge>
            </Group>

            <Group spacing="xs">
              <Button
                variant="subtle"
                color="gray"
                size="sm"
                onClick={() => handleNavigation("/status")}
              >
                Lacak Status
              </Button>
              <Button
                radius="sm"
                style={{ backgroundColor: primaryColor }}
                size="sm"
                onClick={() => handleNavigation("/login")}
              >
                Login Admin
              </Button>
            </Group>
          </Group>
        </Container>
      </Box>

      {/* KONTEN UTAMA - HERO SECTION */}
      <Box py={{ base: 40, md: 80 }} style={{ background: softBg }}>
        <Container size="xl">
          <Grid gutter={{ base: "md", md: "xl" }} align="flex-start">
            {/* KIRI - HEADLINE DAN TOMBOL AKSI */}
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Text
                fw={800}
                fz={{ base: 36, md: 52 }}
                lh={1.2}
                style={{ color: primaryColor }}
                span
              >
                Sistem Layanan Pengaduan <br />
                Tanda Tangan Elektronik {" "}
                
                <br />
                Kabupaten Indramayu
              </Text>

              <Text mt="md" c="dark" maw={650} fz={{ base: "md", md: "lg" }}>
                Solusi terpadu untuk melaporkan kendala operasional TTE di
                Kabupaten Indramayu. Proses transparan, aman, dan efisien.
                Prioritas kami adalah memastikan setiap laporan ditangani dengan
                cepat dan akurat.
              </Text>

              <Group mt="xl" spacing="md">
                <Button
                  size="xl"
                  radius="lg"
                  style={{ backgroundColor: primaryColor }}
                  leftSection={<IconMessage size={22} />}
                  onClick={() => handleNavigation("/laporan-pengaduan")}
                >
                  Buat Laporan Baru
                </Button>

                <Button
                  size="xl"
                  variant="outline"
                  radius="lg"
                  color={primaryColor}
                  leftSection={<IconSearch size={22} />}
                  onClick={() => handleNavigation("/status")}
                >
                  Cek Status Laporan
                </Button>
              </Group>

              <Divider my="xl" label="Keunggulan Kami" labelPosition="left" />

              <Grid gutter="xl">
                {benefits.map((item, index) => (
                  <Grid.Col key={index} span={{ base: 12, sm: 4 }}>
                    <Stack spacing="xs">
                      {item.icon}
                      <Text fw={700} fz="sm" style={{ color: theme.colors.gray[9] }}>
                        {item.title}
                      </Text>
                      <Text fz="xs" c="dimmed">
                        {item.desc}
                      </Text>
                    </Stack>
                  </Grid.Col>
                ))}
              </Grid>
            </Grid.Col>

            {/* KANAN - ALUR PENGADUAN */}
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Card
                shadow="xl"
                radius="xl"
                p={{ base: "xl", md: 40 }}
                style={{ background: "white", borderTop: `6px solid ${primaryColor}` }}
              >
                <Text
                  fw={700}
                  fz="h3"
                  mb="xl"
                  style={{ color: primaryColor }}
                  ta="center"
                >
                  Alur Pengaduan TTE (4 Langkah Mudah)
                </Text>

                <Stack spacing="lg">
                  {panduan.map((item, index) => (
                    <Group key={index} wrap="nowrap" align="center" spacing="md">
                      <ThemeIcon
                        size={48}
                        radius="md"
                        variant="filled"
                        style={{ backgroundColor: primaryColor }}
                      >
                        {item.icon}
                      </ThemeIcon>
                      <Stack spacing={0} style={{ flexGrow: 1 }}>
                        <Text fw={600} fz="lg" style={{ color: theme.colors.gray[9] }}>
                          {item.title}
                        </Text>
                        <Text fz="sm" c="dimmed">
                          {item.desc}
                        </Text>
                      </Stack>
                    </Group>
                  ))}
                </Stack>
              </Card>
            </Grid.Col>
          </Grid>
        </Container>
      </Box>

      {/* SECTION PENGUMUMAN (Di bawah Hero) */}
      <Box py={{ base: 30, md: 50 }}>
        <Container size="xl">
          <Text
            fw={700}
            fz="h2"
            mb="lg"
            style={{ color: primaryColor }}
            ta="center"
          >
            Info & Pengumuman Terbaru
          </Text>

          <Grid gutter="xl">
            {pengumuman.map((item, index) => (
              <Grid.Col key={index} span={{ base: 12, md: 4 }}>
                <Card
                  shadow="sm"
                  radius="lg"
                  p="lg"
                  withBorder
                  style={{ height: "100%" }}
                >
                  <Group justify="space-between" mb="xs">
                    <Group spacing="xs">
                      <ThemeIcon
                        size="md"
                        radius="sm"
                        variant="light"
                        color={item.color}
                      >
                        {item.icon}
                      </ThemeIcon>
                      <Text fw={700} fz="sm" style={{ color: theme.colors.gray[9] }}>
                        {item.title}
                      </Text>
                    </Group>
                    <Badge color={item.color} variant="outline" size="sm">
                      {item.date}
                    </Badge>
                  </Group>
                  <Text fz="sm" c="dimmed">
                    {item.detail}
                  </Text>
                  <Button
                    variant="light"
                    color={primaryColor}
                    size="xs"
                    mt="md"
                    fullWidth
                    rightSection={<IconChevronRight size={16} />}
                    onClick={() => handleNavigation(`/pengumuman/${item.id}`)}
                  >
                    Baca Selengkapnya
                  </Button>
                </Card>
              </Grid.Col>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FOOTER */}
      <Box
        py="md"
        style={{
          background: theme.colors.gray[1],
          borderTop: `1px solid ${theme.colors.gray[3]}`,
        }}
      >
        <Container size="xl">
          <Group justify="space-between">
            <Text fz="xs" c="gray">
              Sistem Pengaduan Tanda Tangan Elektronik Kabupaten Indramayu
            </Text>
            <Text fz="xs" c="gray">
              © 2025 • Dikelola oleh Diskominfo Indramayu
            </Text>
          </Group>
        </Container>
      </Box>

      {/* FAB BUTTON */}
      <Affix position={{ bottom: 30, right: 30 }}>
        <Transition transition="slide-up" mounted={true}>
          {(transitionStyles) => (
            <ActionIcon
              size={54}
              radius="xl"
              variant="filled"
              color="orange"
              style={{
                ...transitionStyles,
                boxShadow: theme.shadows.xl,
                zIndex: 1000,
              }}
              aria-label="Tombol Bantuan dan FAQ"
              onClick={() => handleNavigation("/help")}
            >
              <IconHelp size={28} />
            </ActionIcon>
          )}
        </Transition>
      </Affix>
    </Box>
  );
}