import React, { useState, useEffect, useRef } from "react";
import API from "../services/api"; 
import {
  Box,
  Title,
  Text,
  Paper,
  Group,
  Button,
  Table,
  Textarea,
  Badge,
  Modal,
  Stack,
  Card,
  TextInput,
  Menu,
  ActionIcon,
  SimpleGrid,
  LoadingOverlay,
  Select,
  Image,
  Divider,
  FileInput,
  rem,
  Code,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import {
  IconPlus,
  IconEye,
  IconSearch,
  IconTrash,
  IconDotsVertical,
  IconProgress,
  IconCircleCheck,
  IconFileExport,
  IconEdit,
  IconAlertCircle,
  IconMail,
  IconId,
  IconArrowUpRight,
  IconArrowDownLeft,
  IconFileTypePdf,
  IconInfoCircle,
} from "@tabler/icons-react";
import Navbar from "../components/Navbar";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import dayjs from "dayjs";
import "dayjs/locale/id";
dayjs.locale("id");

const REQUEST_TYPES = [
  "Revisi Data",
  "Perpanjangan Sertifikat",
  "Perbaikan Dokumen",
  "Aktivasi/Nonaktif Pengguna",
];

const STATUS_OPTIONS = ["Diproses", "Selesai", "Ditolak"];

const STATUS_STATS = [
  { key: "total", title: "Total Pengaduan", color: "indigo" },
  { key: "diproses", title: "Diproses", color: "orange" },
  { key: "selesai", title: "Selesai", color: "teal" },
  { key: "ditolak", title: "Ditolak", color: "gray" },
];

const formatDate = (d) => (d ? dayjs(d).format("DD MMM YYYY, HH:mm") : "-");
const formatTicketNumber = (id) => `REF/${dayjs().format("YYYY")}/${String(id || "0").padStart(4, "0")}`; 

const getStatusColor = (status) => {
  switch (status) {
    case "Diproses":
      return "orange";
    case "Selesai":
      return "teal";
    case "Ditolak":
      return "gray";
    default:
      return "gray";
  }
};

const getStatusIcon = (status) => {
  switch (status) {
    case "Diproses":
      return <IconProgress size={12} />;
    case "Selesai":
      return <IconCircleCheck size={12} />;
    case "Ditolak":
      return <IconAlertCircle size={12} />;
    default:
      return null;
  }
};

const ConfirmationLetterContent = ({ note }) => {
  if (!note) return null;

  const refNumber = note.nomorTiket || formatTicketNumber(note.id); 
  const dateCompleted = note.completedAt ? formatDate(note.completedAt) : (note.status === "Selesai" ? formatDate(note.updatedAt || note.createdAt) : "-"); 

  const DetailRow = ({ title, value, icon: IconComponent }) => (
    <tr style={{ borderBottom: "1px solid #eee" }}>
      <td style={{ width: 160, padding: "8px 8px", fontWeight: 600, fontSize: 12, verticalAlign: 'top' }}>
        {IconComponent && <IconComponent size={14} style={{ marginRight: 6, verticalAlign: "middle" }} />}
        {title}
      </td>
      <td style={{ width: 8, padding: "8px 8px", fontSize: 12, verticalAlign: 'top' }}>:</td>
      <td style={{ padding: "8px 8px", fontSize: 12, verticalAlign: 'top' }}>{value || "-"}</td>
    </tr>
  );

  return (
    <Box p="lg" style={{ minHeight: 600, background: "#fff", color: "#000", fontSize: 12 }}>
      <Title order={4} align="center" fw={700} style={{ fontSize: 18, marginBottom: 4 }}>
        SURAT KONFIRMASI PENYELESAIAN PENGADUAN
      </Title>
      <Text align="center" fz="xs" c="dimmed" mb="sm">
        Nomor: {refNumber}
      </Text>

      <Divider my="md" size="sm" />

      <Text mb="xs" fz="sm">
        Kepada Yth. Bapak/Ibu {note.user}
      </Text>

      <Text mb="lg" fz="sm" style={{ textAlign: "justify", lineHeight: 1.4 }}>
        Dengan hormat, kami informasikan bahwa pengaduan Anda telah ditindaklanjuti dan diselesaikan. Berikut ringkasan detail pengaduan dan hasilnya:
      </Text>

      <Stack spacing="lg">
        {/* I. Detail Pengaju */}
        <Box>
          <Text fw={700} c="indigo.7" mb="xs" style={{ fontSize: 14 }}>
            I. Detail Pengajuan
          </Text>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 8 }}>
            <tbody>
              <DetailRow title="Nama" value={note.user}  />
              <DetailRow title="Email" value={note.email}  />
              {note.nikNip ? <DetailRow title="NIK/NIP" value={note.nikNip}  /> : null}
            </tbody>
          </table>
        </Box>

        {/* II. Rincian Pengajuan */}
        <Box>
          <Text fw={700} c="indigo.7" mb="xs" style={{ fontSize: 14 }}>
            II. Rincian Pengaduan
          </Text>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 8 }}>
            <tbody>
              <DetailRow title="Jenis Pengajuan" value={note.type} />
              <DetailRow title="Deskripsi" value={note.description || "Tidak ada deskripsi"} />
            </tbody>
          </table>
        </Box>

        {/* III. Hasil Penindaklanjutan */}
        <Box>
          <Text fw={700} c="indigo.7" mb="xs" style={{ fontSize: 14 }}>
            III. Hasil Penindaklanjutan
          </Text>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 8 }}>
            <tbody>
              {/* PERBAIKAN: Hapus Badge, gunakan Text biasa */}
              <DetailRow
                title="Status Akhir"
                value={<Text fz="sm" fw={700}>{note.status}</Text>} 
                
              />
              <DetailRow title="Tanggal Selesai" value={dateCompleted}  />
            </tbody>
          </table>
        </Box>

        <Text mt="md" fz="sm" style={{ textAlign: "justify", lineHeight: 1.4 }}>
          Surat konfirmasi ini dibuat sebagai bukti penanganan dan penyelesaian pengaduan. Jika ada keluhan atau butuh tindak lanjut lebih lanjut, silakan hubungi tim administrasi kami dengan menyebutkan Nomor: {refNumber}.
        </Text>

        <Box style={{ textAlign: "right", marginTop: 40, paddingTop: 20 }}>
          <Text fz="sm">Indramayu, {dayjs().format("D MMMM YYYY")}</Text>
          <Box mt="md" p="md" style={{ display: "inline-block", border: "1px dashed #aaa", textAlign: "center", minWidth: 150 }}>
            <Text fz="sm" fw={700} c="teal.7">Tanda Tangan Elektronik (TTE)</Text>
            <Text fz="xs" c="teal.7">Tim Administrasi</Text>
          </Box>
        </Box>
      </Stack>
    </Box>
  );
};

export default function AdminPengaduan() {
  const [data, setData] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [modalOpen, setModalOpen] = useState(false); 
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [showPdfPreview, setShowPdfPreview] = useState(false); 
  const [statusChanging, setStatusChanging] = useState(false);
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [imageToView, setImageToView] = useState('');

  const detailModalRef = useRef(null);

  const form = useForm({
    initialValues: {
      nama: "",
      nikNip: "",
      email: "",
      kategori: "",
      deskripsi: "",
      buktiFoto: null,
    },
    validate: {
      nama: (v) => (v ? null : "Nama wajib diisi"),
      nikNip: (v) => (v ? null : "NIK/NIP wajib diisi"),
      email: (v) => (/^\S+@\S+$/.test(v) ? null : "Email tidak valid"),
      kategori: (v) => (v ? null : "Pilih kategori"),
    },
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await API.get("/pengaduan");
      const mappedData = res.data.map((item) => ({
        ...item,
        nomorTiket: item.nomorTiket || formatTicketNumber(item.id),
      }));
      setData(mappedData || []);
    } catch (err) {
      console.error("Gagal ambil pengaduan:", err);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddPengaduan = async (values) => {
    try {
      const fd = new FormData();
      fd.append("nama", values.nama);
      fd.append("nikNip", values.nikNip);
      fd.append("email", values.email);
      fd.append("kategori", values.kategori);
      fd.append("deskripsi", values.deskripsi || "");
      if (values.buktiFoto) fd.append("buktiFoto", values.buktiFoto);

      await API.post("/pengaduan/submit", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      form.reset();
      setModalOpen(false);
      await fetchData();
    } catch (err) {
      console.error("Gagal tambah pengaduan:", err);
      alert("Gagal mengirim pengaduan. Cek koneksi / backend.");
    }
  };

  const updateStatus = async (id, status) => {
    setStatusChanging(true);
    try {
      await API.put(`/pengaduan/${id}`, { status });
      const completedAt = status === "Selesai" ? new Date().toISOString() : null;
      setData((prev) =>
        prev.map((p) =>
          p.id === id
            ? { ...p, status, completedAt, updatedAt: new Date().toISOString() }
            : p
        )
      );
      if (selectedNote && selectedNote.id === id) {
        setSelectedNote((s) => ({
          ...s,
          status,
          completedAt,
          updatedAt: new Date().toISOString(),
        }));
      }
    } catch (err) {
      console.error("Gagal update status:", err);
      alert("Gagal update status.");
    } finally {
      setStatusChanging(false);
    }
  };

  const deletePengaduan = async (id) => {
    if (!window.confirm("Yakin ingin menghapus pengaduan ini?")) return;
    try {
      await API.delete(`/pengaduan/${id}`);
      setData((prev) => prev.filter((p) => p.id !== id));
      if (selectedNote && selectedNote.id === id) {
        setDetailModalOpen(false);
        setSelectedNote(null);
      }
    } catch (err) {
      console.error("Gagal hapus:", err);
      alert("Gagal menghapus pengaduan.");
    }
  };

  const handleDownloadPDF = async () => {
    const input = detailModalRef.current;
    if (!input || !selectedNote) return;

    try {
      const originalDisplay = input.style.display;
      input.style.display = 'block'; 

      const canvas = await html2canvas(input, { scale: 1.5, useCORS: true, logging: false });
      
      input.style.display = originalDisplay; 

      const imgData = canvas.toDataURL("image/jpeg", 1.0);
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= -10) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`Surat-Konfirmasi-${selectedNote.user}-${selectedNote.id}.pdf`);
    } catch (err) {
      console.error("Gagal generate PDF:", err);
      alert("Gagal membuat PDF.");
    }
  };

  const filtered = data.filter(
    (n) =>
      n.user?.toLowerCase().includes(search.toLowerCase()) ||
      n.type?.toLowerCase().includes(search.toLowerCase()) ||
      n.nomorTiket?.toLowerCase().includes(search.toLowerCase())
  );

  const total = data.length;
  const diproses = data.filter((d) => d.status === "Diproses").length;
  const selesai = data.filter((d) => d.status === "Selesai").length;
  const ditolak = data.filter((d) => d.status === "Ditolak").length;
  const statValues = { total, diproses, selesai, ditolak };

  const StatCard = ({ title, value, color }) => (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Group position="apart">
        <Stack spacing={0}>
          <Text c="dimmed" fz="sm">{title}</Text>
          <Text fz="h2" fw={700} c={color + ".7"}>{value}</Text>
        </Stack>
        
      </Group>
    </Card>
  );

  const rows = filtered.map((row, i) => (
    <Table.Tr key={row.id}>
      <Table.Td>{i + 1}</Table.Td>
      <Table.Td>
        <Text fw={500}>{row.user}</Text>
        <Text fz="xs" c="dimmed">{row.nikNip || '-'}</Text>
      </Table.Td>
      <Table.Td>{row.email}</Table.Td>
      <Table.Td>
        <Text fz="sm" c="indigo.7" fw={500}>{row.type}</Text>
      </Table.Td>
      {/* Nomor Tiket di Tabel menggunakan Badge */}
      <Table.Td>
        <Badge color="indigo" variant="light" fz="xs" fw={700} radius="xs" style={{ letterSpacing: '0.5px' }}>
          {row.nomorTiket}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Badge color={getStatusColor(row.status)} variant="light" leftSection={getStatusIcon(row.status)} radius="sm">
          {row.status}
        </Badge>
        <Text style={{ fontSize: 11, color: "#666", marginTop: 4 }}>{formatDate(row.createdAt)}</Text>
      </Table.Td>
      <Table.Td style={{ textAlign: "center" }}>
        <Menu shadow="md" width={220} position="bottom-end">
          <Menu.Target>
            <ActionIcon variant="subtle" color="gray"><IconDotsVertical size={18} /></ActionIcon>
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Item leftSection={<IconEye size={16} />} onClick={() => { setSelectedNote(row); setDetailModalOpen(true); setShowPdfPreview(false); }}>
              Lihat Detail
            </Menu.Item>

            <Menu.Divider />
            <Menu.Label>Ubah Status</Menu.Label>
            {STATUS_OPTIONS.filter((s) => s !== row.status).map((s) => (
              <Menu.Item
                key={s}
                leftSection={s === "Selesai" ? <IconArrowUpRight size={16} /> : (s === "Ditolak" ? <IconArrowDownLeft size={16} /> : <IconEdit size={16} />)}
                onClick={() => updateStatus(row.id, s)}
                disabled={statusChanging}
              >
                {s}
              </Menu.Item>
            ))}

            <Menu.Divider />
            <Menu.Item color="red" leftSection={<IconTrash size={16} />} onClick={() => deletePengaduan(row.id)}>
              Hapus Pengaduan
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <>
      <Navbar />
      <Box p="xl" style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
        <LoadingOverlay visible={loading} />
        <Paper shadow="xl" p={{ base: "md", sm: "xl" }} radius="lg" withBorder style={{ maxWidth: 1400, margin: "auto" }}>
          <Title order={2} fw={700} c="indigo.7" mb="xs">Sistem Pengaduan TTE</Title>
          <Text c="dimmed" mb="md">Kelola pengaduan Masalah Tanda Tangan Elektronik, lihat, ubah status, hapus, dan download surat konfirmasi.</Text>

          {/* Statistik */}
          <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="lg" mb="lg">
            <StatCard title="Total" value={statValues.total} color="indigo" />
            <StatCard title="Diproses" value={statValues.diproses} color="orange" />
            <StatCard title="Selesai" value={statValues.selesai} color="teal" />
            <StatCard title="Ditolak" value={statValues.ditolak} color="gray" />
          </SimpleGrid>

          <Group mb="md" position="apart">
            <TextInput
              placeholder="Cari nama, jenis, atau nomor tiket..."
              leftSection={<IconSearch size={16} />}
              value={search}
              onChange={(e) => setSearch(e.currentTarget.value)}
              style={{ flex: 1, maxWidth: 520 }}
              radius="md"
              variant="filled"
            />

            <Button color="orange" leftSection={<IconPlus size={18} />} onClick={() => { form.reset(); setModalOpen(true); }}>
              Tambah Pengaduan
            </Button>
          </Group>

          {/* TABEL MODERN */}
          <Box style={{ overflowX: "auto" }}>
            <Table.ScrollContainer minWidth={800}>
              <Table striped highlightOnHover withTableBorder withColumnBorders verticalSpacing="md" mb="xl">
                <Table.Thead style={{ background: "#f1f3f5" }}>
                  <Table.Tr>
                    <Table.Th style={{ width: rem(40) }}>No</Table.Th>
                    <Table.Th>Nama</Table.Th>
                    <Table.Th>Email</Table.Th>
                    <Table.Th>Jenis / Kategori</Table.Th>
                    <Table.Th>Nomor Tiket</Table.Th>
                    <Table.Th>Status & Waktu</Table.Th>
                    <Table.Th style={{ textAlign: "center", width: rem(80) }}>Aksi</Table.Th>
                  </Table.Tr>
                </Table.Thead>

                <Table.Tbody>
                  {filtered.length > 0 ? (
                    rows
                  ) : (
                    <Table.Tr>
                      <Table.Td colSpan={7} style={{ textAlign: "center", color: "#888" }}>
                        Tidak ada data pengaduan yang ditemukan.
                      </Table.Td>
                    </Table.Tr>
                  )}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
          </Box>

          {/* Modal Tambah Pengaduan (Tidak diubah) */}
          <Modal opened={modalOpen} onClose={() => setModalOpen(false)} title={<Title order={3} c="orange.7">Form Pengaduan Baru</Title>} size="lg" centered>
            <form onSubmit={form.onSubmit(handleAddPengaduan)}>
              <Stack spacing="sm">
                <TextInput label="Nama" placeholder="Nama lengkap" {...form.getInputProps("nama")} required />
                <TextInput label="NIK / NIP" placeholder="NIK atau NIP" {...form.getInputProps("nikNip")} required />
                <TextInput label="Email" placeholder="email@example.com" {...form.getInputProps("email")} required />
                <Select label="Kategori" placeholder="Pilih kategori" data={REQUEST_TYPES} {...form.getInputProps("kategori")} required searchable />
                <Textarea label="Deskripsi" placeholder="Jelaskan permasalahan" minRows={4} {...form.getInputProps("deskripsi")} />
                <FileInput label="Bukti Foto (opsional)" placeholder="Pilih gambar" accept="image/*" {...form.getInputProps("buktiFoto")} />
                <Group position="right" mt="md">
                  <Button variant="default" onClick={() => setModalOpen(false)}>Batal</Button>
                  <Button type="submit" color="orange" leftSection={<IconPlus size={16} />}>Kirim Pengaduan</Button>
                </Group>
              </Stack>
            </form>
          </Modal>

          {/* Modal Detail + Preview Surat MODERN */}
          <Modal
            opened={detailModalOpen}
            onClose={() => { setDetailModalOpen(false); setSelectedNote(null); setShowPdfPreview(false); }}
            title={<Title order={3} c="indigo.7">Detail Pengaduan</Title>}
            size="xl" 
            centered
          >
            {selectedNote && (
              <Stack spacing="md">
                {/* Bagian Detail Ringkas */}
                <Card shadow="sm" padding="lg" radius="md" withBorder>
                  <Group position="apart" align="flex-start">
                    {/* Info Kiri */}
                    <Stack spacing={6}>
                      <Text fw={700} fz="lg" c="indigo.7">{selectedNote.user}</Text>
                      <Text fz="sm" c="dimmed"><IconMail size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />{selectedNote.email}</Text>
                      <Text fz="sm" c="dimmed"><IconId size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />{selectedNote.nikNip || "-"}</Text>
                      {/* Nomor Tiket di modal detail menggunakan Badge */}
                      <Text fz="sm" c="dimmed">Nomor Tiket: <Badge color="indigo" variant="light" fw={700} radius="xs" style={{ letterSpacing: '0.5px' }}>{selectedNote.nomorTiket || "-"}</Badge></Text>
                      <Badge color={getStatusColor(selectedNote.status)} variant="filled" mt={8} size="lg" leftSection={getStatusIcon(selectedNote.status)}>{selectedNote.status}</Badge>
                    </Stack>

                    {/* Bukti Foto (Kanan) - Sekarang Clickable */}
                    <Box style={{ textAlign: 'right' }}>
                      <Text fz="xs" c="dimmed" mb={4}>Bukti Foto ({selectedNote.type})</Text>
                      {selectedNote.buktiFoto ? (
                        <Image
                          src={`http://localhost:5000${selectedNote.buktiFoto}`}
                          alt="bukti"
                          width={140}
                          height={100}
                          radius="md"
                          style={{ objectFit: "cover", cursor: 'pointer' }}
                          onClick={() => {
                            setImageToView(`http://localhost:5000${selectedNote.buktiFoto}`);
                            setImageModalOpen(true);
                          }}
                        />
                      ) : (
                        <Box style={{ width: 140, height: 100, borderRadius: 8, background: "#f1f3f5", border: '1px dashed #ccc', display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Text fz="xs" c="dimmed">Tidak ada Foto</Text>
                        </Box>
                      )}
                    </Box>
                  </Group>

                  <Divider my="md" />

                  <Text fw={700} mb="xs">Deskripsi Pengaduan ({selectedNote.type})</Text>
                  <Text mb="sm" style={{ whiteSpace: 'pre-wrap', maxHeight: 150, overflowY: 'auto', padding: '0 4px' }} fz="sm">{selectedNote.description || "- Tidak ada deskripsi rinci -"}</Text>

                  <Group position="apart" mt="lg">
                    <Text fz="xs" c="dimmed">Dibuat: {formatDate(selectedNote.createdAt)}</Text>

                    <Group>
                      <Button
                        variant={showPdfPreview ? "filled" : "light"}
                        color="teal"
                        size="sm"
                        onClick={() => setShowPdfPreview(!showPdfPreview)}
                        leftSection={<IconFileTypePdf size={18} />}
                      >
                        {showPdfPreview ? "Sembunyikan Surat" : "Lihat Surat Konfirmasi"}
                      </Button>

                      <Button
                        color="green"
                        size="sm"
                        disabled={selectedNote.status !== "Selesai"}
                        onClick={handleDownloadPDF}
                        leftSection={<IconFileExport size={18} />}
                      >
                        Download PDF
                      </Button>
                    </Group>
                  </Group>
                </Card>

                {/* Preview Surat (Tampil/Sembunyi) */}
                <div ref={detailModalRef} style={{ display: showPdfPreview ? 'block' : 'none', border: '1px solid #eee', borderRadius: 8, overflow: 'hidden' }}>
                    <Box style={{ backgroundColor: '#f8f9fa', padding: '8px 16px' }}>
                        
                    </Box>
                    <ConfirmationLetterContent note={selectedNote} />
                </div>
              </Stack>
            )}
          </Modal>

          {/* --- MODAL PERBESAR GAMBAR BARU --- */}
          <Modal
            opened={imageModalOpen}
            onClose={() => { setImageModalOpen(false); setImageToView(''); }}
            title={<Title order={3} c="indigo.7">Pratinjau Bukti Foto</Title>}
            size="xl"
            centered
          >
            {imageToView ? (
              <Image
                src={imageToView}
                alt="Bukti Pengaduan"
                style={{ maxHeight: '80vh', width: '100%', objectFit: 'contain' }}
                radius="md"
              />
            ) : (
                <Text c="dimmed">Gagal memuat gambar.</Text>
            )}
          </Modal>
          {/* ---------------------------------- */}

        </Paper>
      </Box>
    </>
  );
}