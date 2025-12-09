import {
  Container,
  Text,
  Stack,
  Card,
  Group,
  Badge,
  Divider,
  Title,
  Button,
  Anchor,
  Box,
  useMantineTheme,
  List,
} from "@mantine/core";
import {
  IconArrowLeft,
  IconCalendarEvent,
  IconClock,
  IconUserCheck,
  IconAlertTriangle,
  IconShieldLock,
  IconServer,
  IconInfoCircle,
  IconMessage, 
} from "@tabler/icons-react";
import { useNavigate, useParams } from "react-router-dom";

const DUMMY_ANNOUNCEMENTS = [
  {
    id: "maintenance-tte",
    title: "Maintenance Rutin Sistem Tanda Tangan Elektronik",
    date: "25 November 2025",
    time: "23:00 WIB - 02:00 WIB (3 Jam)",
    status: "Penting",
    color: "red",
    icon: <IconAlertTriangle size={24} />,
    summary: "Pemeliharaan sistem TTE untuk meningkatkan stabilitas dan performa layanan.",
    details: [
      "Pelaksanaan pemeliharaan rutin akan dilakukan pada waktu yang disebutkan di atas. Tujuan utama adalah untuk mengoptimalkan infrastruktur server dan memperbarui komponen perangkat lunak inti.",
      "Seluruh layanan yang terkait dengan pembuatan TTE, validasi, dan akses ke portal admin akan **dihentikan sementara** selama periode maintenance.",
    ],
    impacts: [
      "Layanan TTE tidak dapat diakses.",
      "Proses penandatanganan dokumen elektronik akan ditunda.",
      "Portal monitoring status TTE mungkin mengalami kendala.",
    ],
    instructions: [
      "Dimohon kepada seluruh OPD untuk menyelesaikan semua proses penandatanganan dokumen sebelum pukul 23:00 WIB.",
      "Jika ada dokumen mendesak, harap segera koordinasi dengan Tim TTE Diskominfo sebelum jadwal maintenance.",
    ],
    pic: "Tim Teknis TTE Diskominfo Indramayu",
  },
  {
    id: "peningkatan-keamanan",
    title: "Pembaruan Protokol Keamanan Data dan Enkripsi",
    date: "15 Januari 2025",
    time: "Sepanjang Hari",
    status: "Informasi",
    color: "green",
    icon: <IconShieldLock size={24} />,
    summary: "Implementasi protokol keamanan data terbaru untuk menjamin kerahasiaan dokumen TTE.",
    details: [
      "Pembaruan ini berfokus pada peningkatan enkripsi data dan penguatan lapisan keamanan server. Tujuannya adalah untuk melindungi TTE dari ancaman siber yang terus berkembang.",
      "Kami menerapkan standar keamanan ISO 27001 dan menggunakan enkripsi elliptic curve terbaru.",
    ],
    impacts: [
      "Tidak ada dampak langsung terhadap pengguna umum.",
      "Administrator sistem mungkin diminta untuk memperbarui kredensial mereka (Multi-Factor Authentication).",
    ],
    instructions: [
      "Pastikan perangkat yang digunakan untuk mengakses sistem TTE memiliki antivirus dan sistem operasi yang terbarui.",
      "Laporkan segera kepada Tim Teknis jika menemukan aktivitas mencurigakan.",
    ],
    pic: "Divisi Keamanan Siber dan Audit",
  },
  {
    id: "migrasi-server",
    title: "Jadwal Migrasi Server Utama TTE Kabupaten Indramayu",
    date: "10 Desember 2024",
    time: "08:00 WIB - 17:00 WIB",
    status: "Waspada",
    color: "yellow",
    icon: <IconServer size={24} />,
    summary: "Migrasi ke infrastruktur server baru untuk peningkatan kapasitas dan performa layanan TTE.",
    details: [
      "Dalam upaya memberikan layanan yang lebih cepat dan handal, kami akan memindahkan data dan aplikasi TTE ke infrastruktur cloud yang baru dan lebih modern.",
      "Infrastruktur baru ini memiliki redundansi yang lebih tinggi, meminimalkan risiko downtime di masa depan.",
    ],
    impacts: [
      "Layanan TTE berpotensi mengalami gangguan intermiten (maksimal 4 jam total downtime).",
      "Kecepatan pemrosesan dokumen diharapkan meningkat setelah migrasi selesai.",
    ],
    instructions: [
      "Mohon bersabar jika mengalami keterlambatan akses selama periode yang disebutkan.",
      "Jika setelah pukul 17:00 WIB layanan masih tidak dapat diakses, segera laporkan ke Tim Dukungan.",
    ],
    pic: "Administrator Server & Jaringan",
  },
];

export default function AnnouncementDetailPage() {
  const theme = useMantineTheme();
  const navigate = useNavigate();
  const { id } = useParams();

  const announcement = DUMMY_ANNOUNCEMENTS.find((a) => a.id === id);

  if (!announcement) {
    return (
      <Container size="md" py={80} style={{ minHeight: "80vh" }}>
        <Card shadow="sm" p="xl" radius="md" withBorder>
          <Title order={2} ta="center" c="red">
            Pengumuman Tidak Ditemukan
          </Title>
          <Text ta="center" c="dimmed" mt="md">
            ID pengumuman **'{id || 'tidak terdefinisi'}'** yang Anda cari tidak tersedia.
            <br/>Mohon kembali ke beranda untuk memilih pengumuman yang valid.
          </Text>
          <Group justify="center" mt="xl">
            <Button
              variant="light"
              color="blue"
              leftSection={<IconArrowLeft size={16} />}
              onClick={() => navigate("/")}
            >
              Kembali ke Beranda
            </Button>
          </Group>
        </Card>
      </Container>
    );
  }

  return (
    <Box py={{ base: 30, md: 60 }} style={{ minHeight: "90vh", background: theme.colors.gray[0] }}>
      <Container size="lg">
        <Stack spacing="xl">
          {/* Tombol Kembali */}
          <Anchor
            component="button"
            type="button"
            onClick={() => navigate(-1)} 
            size="md"
            style={{ color: theme.colors.blue[6] }}
            fw={600}
          >
            <Group spacing="xs">
              <IconArrowLeft size={20} />
              <Text span>Kembali ke Daftar Pengumuman</Text>
            </Group>
          </Anchor>

          <Card shadow="xl" p={{ base: "md", sm: "xl" }} radius="lg" withBorder>
            <Stack spacing="lg">
              {/* Header Pengumuman */}
              <Group wrap="nowrap" align="flex-start" spacing="md">
                <Box style={{ color: theme.colors[announcement.color][6] }}>
                    {announcement.icon}
                </Box>
                <Stack spacing={0}>
                    <Title order={1} c={theme.colors.blue[7]}>
                        {announcement.title}
                    </Title>
                    <Text fz="md" c="dimmed" mt={5}>
                        {announcement.summary}
                    </Text>
                </Stack>
              </Group>

              <Divider />

              {/* Info Waktu dan Status */}
              <Group spacing="xl" wrap="wrap">
                <Group spacing={5}>
                  <IconCalendarEvent size={20} color={theme.colors.gray[6]} />
                  <Text fz="sm" fw={600} c="dimmed">Tanggal:</Text>
                  <Text fz="md" fw={700}>{announcement.date}</Text>
                </Group>
                <Group spacing={5}>
                  <IconClock size={20} color={theme.colors.gray[6]} />
                  <Text fz="sm" fw={600} c="dimmed">Waktu:</Text>
                  <Text fz="md" fw={700}>{announcement.time}</Text>
                </Group>
                <Badge color={announcement.color} variant="dot" size="lg">
                  Status: {announcement.status}
                </Badge>
              </Group>

              <Divider label="Rincian Pengumuman" labelPosition="center" />

              {/* Detail Teknis */}
              <Stack spacing="md">
                <Title order={3} c={theme.colors.gray[8]}>Penjelasan Lengkap</Title>
                {announcement.details.map((paragraf, index) => (
                  <Text key={index} fz="md" lh={1.6}>
                    {paragraf}
                  </Text>
                ))}
              </Stack>

              {/* Dampak Layanan */}
              {announcement.impacts && announcement.impacts.length > 0 && (
                <Stack spacing="xs">
                  <Title order={3} c={theme.colors.red[6]} mt="md">
                    <Group spacing="xs">
                        <IconAlertTriangle size={24} />
                        Dampak Layanan
                    </Group>
                  </Title>
                  <List spacing="xs" withPadding>
                    {announcement.impacts.map((impact, index) => (
                      <List.Item key={index} icon={<IconInfoCircle size={16} color={theme.colors.red[6]} />}>
                        <Text fz="md" fw={500}>{impact}</Text>
                      </List.Item>
                    ))}
                  </List>
                </Stack>
              )}
              
              {/* Instruksi Pengguna */}
              {announcement.instructions && announcement.instructions.length > 0 && (
                <Stack spacing="xs">
                  <Title order={3} c={theme.colors.blue[6]} mt="md">
                    <Group spacing="xs">
                        <IconUserCheck size={24} />
                        Instruksi Pengguna
                    </Group>
                  </Title>
                  <List spacing="xs" type="ordered" withPadding>
                    {announcement.instructions.map((inst, index) => (
                      <List.Item key={index}>
                        <Text fz="md">{inst}</Text>
                      </List.Item>
                    ))}
                  </List>
                </Stack>
              )}

              <Divider />

              {/* Informasi Kontak */}
              <Group justify="space-between" align="center" mt="md" wrap="wrap">
                <Text fz="sm" c="dimmed">
                  **Penanggung Jawab:**
                </Text>
                <Badge size="lg" variant="light" color="cyan">
                    {announcement.pic}
                </Badge>
              </Group>

              <Button
                mt="xl"
                size="lg"
                variant="filled"
                color="blue"
                leftSection={<IconMessage size={20} />}
                onClick={() => navigate("/laporan-pengaduan")}
              >
                Laporkan Kendala Terkait Sekarang
              </Button>
            </Stack>
          </Card>
        </Stack>
      </Container>
    </Box>
  );
}