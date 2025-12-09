import { useState, useEffect, useMemo } from "react";
import {
  Box,
  Title,
  Text,
  Paper,
  Table,
  Group,
  Badge,
  rem,
  Divider,
  useMantineTheme,
  Input,
  Select,
  Loader,
  Card,
  Grid,
} from "@mantine/core";
import {
  IconUsers,
  IconSearch,
  IconCalendarEvent,
  IconChevronDown,
  IconBuilding,
  IconAlertTriangle,
  IconX,
  IconDatabase,
} from "@tabler/icons-react";
import Navbar from "../components/Navbar";
import API from "../services/api";

const UNIT_KERJA_OPTIONS = [
  { value: "all", label: "Semua Unit Kerja" },
  { value: "Sekretariat Daerah", label: "Sekretariat Daerah (Setda)" },
  { value: "Sekretariat DPRD", label: "Sekretariat DPRD" },
  { value: "Inspektorat", label: "Inspektorat" },
  { value: "Dinas Pendidikan dan Kebudayaan", label: "Dinas Pendidikan dan Kebudayaan (Disdikbud)" },
  { value: "Dinas Kesehatan", label: "Dinas Kesehatan" },
  { value: "Dinas Pekerjaan Umum dan Penataan Ruang", label: "Dinas Pekerjaan Umum dan Penataan Ruang (PUPR)" },
  { value: "Satuan Polisi Pamong Praja dan Pemadam Kebakaran", label: "Satuan Polisi Pamong Praja dan Pemadam Kebakaran (Satpol PP‑Damkar)" },
  { value: "Dinas Lingkungan Hidup", label: "Dinas Lingkungan Hidup (DLH)" },
  { value: "Dinas Koperasi, Usaha Kecil, Menengah, Perdagangan dan Perindustrian", label: "Dinas Koperasi, Usaha Kecil, Menengah, Perdagangan dan Perindustrian (Diskop‑UKM‑Perindag)" },
  { value: "Dinas Perumahan, Kawasan Permukiman, dan Pertanahan", label: "Dinas Perumahan, Kawasan Permukiman, dan Pertanahan" },
  { value: "Dinas Kependudukan dan Pencatatan Sipil", label: "Dinas Kependudukan dan Pencatatan Sipil (Disdukcapil)" },
  { value: "Dinas Pemberdayaan Masyarakat Desa", label: "Dinas Pemberdayaan Masyarakat Desa (DPMD)" },
  { value: "Dinas Sosial", label: "Dinas Sosial" },
  { value: "Dinas Tenaga Kerja", label: "Dinas Tenaga Kerja" },
  { value: "Dinas Perhubungan", label: "Dinas Perhubungan" },
  { value: "Dinas Komunikasi dan Informatika", label: "Dinas Komunikasi dan Informatika (Diskominfo)" },
  { value: "Dinas Pariwisata, Kepemudaan dan Olahraga", label: "Dinas Pariwisata, Kepemudaan dan Olahraga" },
  { value: "Dinas Perikanan dan Kelautan", label: "Dinas Perikanan dan Kelautan" },
  { value: "Dinas Ketahanan Pangan dan Pertanian", label: "Dinas Ketahanan Pangan dan Pertanian" },
  { value: "Dinas Pengendalian Penduduk, Keluarga Berencana, Pemberdayaan Perempuan dan Perlindungan Anak", label: "Dinas Pengendalian Penduduk, Keluarga Berencana, Pemberdayaan Perempuan dan Perlindungan Anak (Disduk‑P3A)" },
  { value: "Dinas Kearsipan dan Perpustakaan", label: "Dinas Kearsipan dan Perpustakaan" },
  { value: "Badan Perencanaan Pembangunan Daerah, Penelitian dan Pengembangan", label: "Badan Perencanaan Pembangunan Daerah, Penelitian dan Pengembangan (Bappeda‑Litbang)" },
  { value: "Badan Kepegawaian dan Pengembangan Sumber Daya Manusia", label: "Badan Kepegawaian dan Pengembangan Sumber Daya Manusia (BKPSDM)" },
  { value: "Badan Keuangan dan Aset Daerah", label: "Badan Keuangan dan Aset Daerah (BKAD)" },
  { value: "Badan Kesatuan Bangsa dan Politik", label: "Badan Kesatuan Bangsa dan Politik (Kesbangpol)" },
  { value: "Badan Penanggulangan Bencana Daerah", label: "Badan Penanggulangan Bencana Daerah (BPBD)" },
  { value: "Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu", label: "Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu (DPMPTSP)" },
  { value: "Badan Pendapatan Daerah", label: "Badan Pendapatan Daerah (Bapenda)" },
];

const getDaysRemaining = (expiryDate) => {
  if (!expiryDate) return null;
  const now = new Date();
  const expiry = new Date(expiryDate);
  const diffTime = expiry.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

const StatCard = ({ title, value, icon: Icon, color, bgColor, borderColor }) => {
  const theme = useMantineTheme();
  return (
    <Card
      radius="md"
      shadow="md"
      withBorder
      style={{
        backgroundColor: bgColor || theme.colors.dark[7],
        borderColor: borderColor || theme.colors.dark[5],
        padding: rem(10), 
        minWidth: rem(140), 
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'column', 
        textAlign: 'center',
        height: rem(90),
        flexShrink: 0, 
      }}
    >
      <Icon size={24} color={color} style={{ flexShrink: 0, marginBottom: rem(4) }} />
      <Text fw={700} size="lg" c={color} > 
        {value}
      </Text>
      <Text size="xs" c="gray.5" tt="uppercase" fw={600} style={{ lineHeight: 1.2 }}>
        {title}
      </Text>
    </Card>
  );
};

export default function DisplayPage() {
  const theme = useMantineTheme();
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get("/tte");
        setData(res.data);
      } catch (err) {
        console.error("Gagal mengambil data TTE:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredData = useMemo(() => {
    let filtered = data;
    if (selectedCategory !== "all") {
      filtered = filtered.filter((d) =>
        d.unit_kerja?.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }

    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (d) =>
          d.nama?.toLowerCase().includes(lower) ||
          d.nip?.includes(lower) ||
          d.jabatan?.toLowerCase().includes(lower) ||
          d.unit_kerja?.toLowerCase().includes(lower)
      );
    }

    return filtered;
  }, [data, selectedCategory, searchTerm]);

  const stats = useMemo(() => {
    let soon = 0,
      expired = 0;
    filteredData.forEach((item) => {
      const days = getDaysRemaining(item.tgl_expired);
      if (days <= 0) expired++;
      else if (days > 0 && days <= 30) soon++;
    });
    return { soon, expired };
  }, [filteredData]);

  const countUniqueUnits = useMemo(() => {
    const units = data.map(item => item.unit_kerja).filter(Boolean);
    const uniqueUnits = new Set(units);
    return uniqueUnits.size;
  }, [data]);

  const rows =
    filteredData.length > 0 ? (
      filteredData.map((item, index) => {
        const days = getDaysRemaining(item.tgl_expired);
        const expired = days <= 0;
        const soon = days > 0 && days <= 30;
        const badgeColor = expired ? "red" : soon ? "orange" : "green";

        return (
          <Table.Tr
            key={index}
            style={{
              backgroundColor: theme.colors.dark[7],
              borderBottom: `1px solid ${theme.colors.dark[5]}`,
            }}
          >
            <Table.Td align="center" c="gray.3">
              {index + 1}
            </Table.Td>
            <Table.Td c="gray.1" fw={500}>
              {item.nama}
            </Table.Td>
            <Table.Td c="gray.4">{item.nip}</Table.Td>
            <Table.Td c="gray.4">{item.jabatan}</Table.Td>
            <Table.Td c="gray.3">{item.unit_kerja}</Table.Td>
            <Table.Td align="center">
              <Badge
                size="sm"
                color={
                  item.status?.toUpperCase() === "AKTIF"
                    ? "teal"
                    : "red"
                }
                variant="filled"
              >
                {item.status || "Tidak Ada Status"}
              </Badge>
            </Table.Td>
            <Table.Td align="center">
              <Text size="sm" fw={500} c="gray.1">
                {new Date(item.tgl_expired).toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </Text>
              <Badge
                mt={4}
                size="sm"
                color={badgeColor}
                variant="light"
                leftSection={<IconCalendarEvent size={13} />}
              >
                {expired
                  ? `LEWAT ${Math.abs(days)} HARI`
                  : `${days} HARI LAGI`}
              </Badge>
            </Table.Td>
          </Table.Tr>
        );
      })
    ) : (
      <Table.Tr>
        <Table.Td colSpan={7} align="center" c="gray.5">
          Tidak ada data ditemukan.
        </Table.Td>
      </Table.Tr>
    );

  return (
    <>
      <Navbar />
      <Box
        p="xl"
        style={{
          backgroundColor: theme.colors.dark[9],
          minHeight: "100vh",
        }}
      >
        <Paper
          p="xl"
          radius="lg"
          shadow="xl"
          withBorder
          style={{
            backgroundColor: theme.colors.dark[8],
            borderColor: theme.colors.dark[6],
          }}
        >
          {/* === HEADER + CARD SEJAJAR === */}
          {/* Group dibuat space-between agar title di kiri, cards di kanan */}
          <Group mb="xl" justify="space-between" align="center" wrap="wrap">
            <div>
              <Title order={2} c="blue.3" fw={800} style={{ minWidth: rem(300) }}>
                MONITORING DATA TTE PEGAWAI
              </Title>
              <Text size="sm" c="gray.5">
                Unit Saat Ini: {selectedCategory === "all" ? "Semua Unit Kerja" : selectedCategory}
              </Text>
            </div>

            {/* Card statistik yang ringkas (flex-end) */}
            <Group gap="md" wrap="wrap" justify="flex-end">
                <StatCard
                    title={selectedCategory === "all" ? "TOTAL PENGGUNA" : "PENGGUNA DI UNIT INI"}
                    value={filteredData.length}  
                    icon={IconUsers}
                    color={theme.colors.blue[4]}
                />
                <StatCard
                    title="AKAN KADALUARSA (< 30 HR)"
                    value={stats.soon}
                    icon={IconAlertTriangle}
                    color={theme.colors.orange[4]}
                    bgColor={theme.colors.dark[7]}
                    borderColor={theme.colors.orange[5]}
                />
                <StatCard
                    title="SUDAH KADALUARSA"
                    value={stats.expired}
                    icon={IconX}
                    color={theme.colors.red[4]}
                    bgColor={theme.colors.dark[7]}
                    borderColor={theme.colors.red[5]}
                />
                <StatCard
                    title="TOTAL UNIT KERJA (UNIK)"
                    value={countUniqueUnits}
                    icon={IconBuilding}
                    color={theme.colors.violet[4]}
                />
            </Group>
          </Group>

          <Divider mb="lg" color={theme.colors.dark[6]} />

          {/* === FILTER === */}
          <Group mb="lg" gap="md" align="flex-end" wrap="wrap">
            <Input
              placeholder="Cari nama / NIP / jabatan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.currentTarget.value)}
              leftSection={<IconSearch size={16} />}
              styles={{
                input: {
                  width: rem(250),
                  backgroundColor: theme.colors.dark[7],
                  color: theme.colors.gray[0],
                  borderColor: theme.colors.dark[5],
                },
              }}
            />

            <Select
              data={UNIT_KERJA_OPTIONS}
              value={selectedCategory}
              onChange={setSelectedCategory}
              leftSection={<IconUsers size={16} />}
              rightSection={<IconChevronDown size={16} />}
              style={{ width: rem(280) }}
              styles={{
                input: {
                  backgroundColor: theme.colors.dark[7],
                  color: theme.colors.gray[0],
                  borderColor: theme.colors.dark[5],
                },
              }}
            />
          </Group>

          {/* === TABLE === */}
          {loading ? (
            <Group justify="center">
              <Loader color="blue" />
            </Group>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <Table
                highlightOnHover
                withColumnBorders
                verticalSpacing="sm"
                style={{
                  backgroundColor: theme.colors.dark[7],
                  borderColor: theme.colors.dark[6],
                  borderRadius: rem(8),
                }}
              >
                <Table.Thead
                  style={{
                    backgroundColor: theme.colors.dark[6],
                  }}
                >
                  <Table.Tr>
                    <Table.Th align="center" c="gray.1">
                      No
                    </Table.Th>
                    <Table.Th c="gray.1">Nama</Table.Th>
                    <Table.Th c="gray.1">NIP</Table.Th>
                    <Table.Th c="gray.1">Jabatan</Table.Th>
                    <Table.Th c="gray.1">Unit Kerja</Table.Th>
                    <Table.Th align="center" c="gray.1">
                      Status
                    </Table.Th>
                    <Table.Th align="center" c="gray.1">
                      Tgl Expired
                    </Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>{rows}</Table.Tbody>
              </Table>
            </div>
          )}
        </Paper>
      </Box>
    </>
  );
}