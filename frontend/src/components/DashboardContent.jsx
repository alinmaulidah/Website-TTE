import React, { useState, useEffect } from "react";
import API from "../services/api";
import {
  Card,
  Grid,
  Text,
  Input,
  Group,
  Button,
  Table,
  Select,
  rem,
  Divider,
  Modal,
  TextInput,
  Stack,
  FileButton,
} from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";
import { notifications } from "@mantine/notifications";
import {
  IconSearch,
  IconFileExport,
  IconFileImport,
  IconPlus,
  IconChevronDown,
  IconFileText,
  IconCheck,
  IconX,
  IconEdit,
  IconTrash,
} from "@tabler/icons-react";
import "@mantine/dates/styles.css";

const CATEGORY_OPTIONS = [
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

export default function DashboardContent() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [kategori, setKategori] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const [excelFile, setExcelFile] = useState(null);
  const [formData, setFormData] = useState({
    id: null,
    nama: "",
    nip: "",
    jabatan: "",
    unit_kerja: "",
    tgl_terbit: null,
    tgl_expired: null,
    status: "Aktif",
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await API.get("/tte");
        const processedData = res.data.map((item) => {
          const tglTerbit = item.tgl_terbit ? new Date(item.tgl_terbit) : null;
          const tglExpired = item.tgl_expired ? new Date(item.tgl_expired) : null;

        let statusBaru = item.status;
        if (tglExpired) {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          if (tglExpired < today) statusBaru = "Kadaluwarsa";
          else statusBaru = "Aktif";
        }

        return {
          ...item,
          tgl_terbit: tglTerbit,
          tgl_expired: tglExpired,
          status: statusBaru,
        };
      });
      setData(processedData);
    } catch (err) {
      console.error(err);
      notifications.show({
        title: "Error",
        message: "Gagal memuat data",
        color: "red",
        icon: <IconX />,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
useEffect(() => {
  setCurrentPage(1);
}, [search, kategori]);


  const searchLower = search.toLowerCase();
  const kategoriLower = kategori ? kategori.toLowerCase() : null;

  const filteredData = data.filter((item) => {
    const matchSearch =
      item.nama?.toLowerCase().includes(searchLower) ||
      item.nip?.includes(search) ||
      item.jabatan?.toLowerCase().includes(searchLower) ||
      item.unit_kerja?.toLowerCase().includes(searchLower);

    const matchKategori =
      kategoriLower && kategoriLower !== "semua"
        ? item.unit_kerja?.toLowerCase().includes(kategoriLower)
        : true;

    return matchSearch && matchKategori;
  });
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

const paginatedData = filteredData.slice(
  (currentPage - 1) * rowsPerPage,
  currentPage * rowsPerPage
);

const countUniqueUnits = () => {
  const units = data.map(item => item.unit_kerja).filter(unit => unit);  
  const uniqueUnits = new Set(units);
  return uniqueUnits.size;
};

  const CARD_DATA = [
    { label: "TOTAL PENGGUNA", key: "total", color: "blue" },
    { label: "TOTAL KADALUARSA", key: "expired", color: "red" },
    { label: "AKTIF", key: "active", color: "green" },
    { label: "JUMLAH UNIT KERJA", key: "unique_units", color: "violet" },  
    {
      label:
        kategori && kategori !== "semua"
          ? `TOTAL ${kategori.toUpperCase()}`
          : "TOTAL (SEMUA UNIT KERJA)",
      key: "category",
      color: "orange",
    },
  ];

  const formatDate = (date) => {
    if (!date) return null;
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const handleSimpanData = async () => {
    if (!formData.nama || !formData.nip) {
      notifications.show({
        title: "Gagal",
        message: "Nama & NIP wajib diisi",
        color: "red",
        icon: <IconX />,
      });
      return;
    }

    if (formData.tgl_expired && formData.tgl_terbit && formData.tgl_expired < formData.tgl_terbit) {
      notifications.show({
        title: "Gagal",
        message: "Tanggal expired tidak boleh lebih awal dari tanggal terbit",
        color: "red",
        icon: <IconX />,
      });
      return;
    }

    const tglTerbitStr = formatDate(formData.tgl_terbit);
    const tglExpiredStr = formatDate(formData.tgl_expired);

    let statusFinal = "Aktif";
    if (formData.tgl_expired) {
      const expiredDate = new Date(formData.tgl_expired);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (expiredDate < today) statusFinal = "Kadaluwarsa";
    }

    const dataToSave = {
      id: formData.id,
      nama: formData.nama,
      nip: formData.nip,
      jabatan: formData.jabatan,
      unit_kerja: formData.unit_kerja,
      tgl_terbit: tglTerbitStr,
      tgl_expired: tglExpiredStr,
      status: statusFinal,
    };

    try {
      if (editMode) {
        await API.put(`/tte/${formData.id}`, dataToSave);
        notifications.show({
          title: "Berhasil",
          message: "Data berhasil diperbarui",
          color: "green",
          icon: <IconCheck />,
        });
      } else {
        await API.post("/tte", dataToSave);
        notifications.show({
          title: "Berhasil",
          message: "Data berhasil ditambahkan",
          color: "green",
          icon: <IconCheck />,
        });
      }

      setModalOpen(false);
      setEditMode(false);
      resetForm();
      fetchData();
    } catch (err) {
      console.error(err);
      notifications.show({
        title: "Gagal",
        message: "Terjadi kesalahan saat menyimpan data",
        color: "red",
        icon: <IconX />,
      });
    }
  };

  const handleEdit = (item) => {
    setFormData({
      id: item.id,
      nama: item.nama || "",
      nip: item.nip || "",
      jabatan: item.jabatan || "",
      unit_kerja: item.unit_kerja || "",
      tgl_terbit: item.tgl_terbit ? new Date(item.tgl_terbit) : null,
      tgl_expired: item.tgl_expired ? new Date(item.tgl_expired) : null,
      status: item.status || "Aktif",
    });
    setEditMode(true);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/tte/${id}`);
      notifications.show({
        title: "Berhasil",
        message: "Data berhasil dihapus",
        color: "green",
        icon: <IconCheck />,
      });
      fetchData();
    } catch (err) {
      console.error(err);
      notifications.show({
        title: "Gagal",
        message: "Tidak bisa menghapus data",
        color: "red",
        icon: <IconX />,
      });
    }
  };

  const resetForm = () => {
    setFormData({
      id: null,
      nama: "",
      nip: "",
      jabatan: "",
      unit_kerja: "",
      tgl_terbit: null,
      tgl_expired: null,
      status: "Aktif",
    });
  };

  const handleExportExcel = () => window.open("http://localhost:5000/api/tte/export/excel", "_blank");
  const handleExportPDF = () => {
    fetch("http://localhost:5000/api/tte/export/pdf")
      .then((res) => res.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "data_tte.pdf";
        a.click();
        window.URL.revokeObjectURL(url);
      });
  };

  const handleImportExcel = async () => {
    if (!excelFile) {
      notifications.show({ color: "red", message: "Pilih file Excel terlebih dahulu!" });
      return;
    }
    const formDataExcel = new FormData();
    formDataExcel.append("file", excelFile);
    try {
      await API.post("/tte/import", formDataExcel, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      notifications.show({ color: "green", message: "Import data berhasil!" });
      setExcelFile(null);
      fetchData();
    } catch (err) {
      notifications.show({ color: "red", message: "Gagal mengimpor data!" });
    }
  };

  const cards = CARD_DATA.map((item) => (
    <Grid.Col span={{ base: 15, md: 8, lg: 2 }} key={item.label}>
      <Card shadow="sm" padding="lg" radius="md" withBorder>
        <Text fw={600} size="sm" c="dimmed"  >
          {item.label}
        </Text>
        <Text fw={700} size="xl" style={{ color: item.color }} mt="xs">
          {item.key === "total"
            ? data.length
            : item.key === "expired"
            ? data.filter((d) => d.status === "Kadaluwarsa").length
            : item.key === "active"
            ? data.filter((d) => d.status === "Aktif").length
            : item.key === "unique_units" 
            ? countUniqueUnits()
            : kategori
            ? data.filter((d) =>
                d.unit_kerja?.toLowerCase().includes(kategori.toLowerCase())
              ).length
            : 0}
        </Text>
      </Card>
    </Grid.Col>
  ));

  return (
    <>
      <Text fw={600} size="xl" mb="lg">
        Sistem Informasi TTE Indramayu
      </Text>

      <Grid gutter="md" mb="xl">
        {cards}
      </Grid>

      <Card shadow="sm" padding="lg" radius="md" withBorder>
        <Group justify="space-between" align="flex-end" mb="md" wrap="wrap">
          <Group gap="md" style={{ flexGrow: 1, minWidth: "400px" }}>
            <Input
              placeholder="Cari nama, NIP, jabatan, atau unit kerja..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leftSection={<IconSearch size={16} />}
              style={{ flexGrow: 1 }}
            />
            <Select
              placeholder="Pilih Kategori"
              data={CATEGORY_OPTIONS}
              value={kategori}
              onChange={setKategori}
              style={{ width: rem(220) }}
              rightSection={<IconChevronDown size={16} />}
              clearable
            />
          </Group>

          <Group justify="flex-end" gap="md" wrap="wrap">
            <FileButton
              key={excelFile ? excelFile.name : "empty"}
              onChange={setExcelFile}
              accept=".xlsx,.xls"
            >
              {(props) => (
                <Button
                  {...props}
                  variant="outline"
                  color="teal"
                  leftSection={<IconFileImport size={18} />}
                >
                  {excelFile ? excelFile.name : "Pilih File Excel"}
                </Button>
              )}
            </FileButton>
            <Button color="teal" onClick={handleImportExcel} disabled={!excelFile}>
              Import Excel
            </Button>

            <Button
              variant="outline"
              color="green"
              leftSection={<IconFileExport size={18} />}
              onClick={handleExportExcel}
            >
              Export Excel
            </Button>
            <Button
              variant="outline"
              color="red"
              leftSection={<IconFileText size={18} />}
              onClick={handleExportPDF}
            >
              Export PDF
            </Button>
            <Button
              color="blue"
              leftSection={<IconPlus size={18} />}
              onClick={() => {
                resetForm();
                setEditMode(false);
                setModalOpen(true);
              }}
            >
              Tambah Data
            </Button>
          </Group>
        </Group>

        <Divider my="md" />

        {/* 🔹 Tabel Data */}
        <div style={{ overflowX: "auto" }}>
          <Table verticalSpacing="sm" striped highlightOnHover withTableBorder>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>No</Table.Th>
                <Table.Th>Nama</Table.Th>
                <Table.Th>NIP</Table.Th>
                <Table.Th>Jabatan</Table.Th>
                <Table.Th>Unit Kerja</Table.Th>
                <Table.Th>Tgl Terbit</Table.Th>
                <Table.Th>Tgl Expired</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Aksi</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {loading ? (
                <Table.Tr>
                  <Table.Td colSpan={9} style={{ textAlign: "center" }}>
                    Memuat data...
                  </Table.Td>
                </Table.Tr>
              ) : filteredData.length === 0 ? (
                <Table.Tr>
                  <Table.Td colSpan={9} style={{ textAlign: "center" }}>
                    Tidak ada data ditemukan.
                  </Table.Td>
                </Table.Tr>
              ) : (
                paginatedData.map((row, i) => (
                  <Table.Tr key={row.id}>
                    <Table.Td>{(currentPage - 1) * rowsPerPage + i + 1}</Table.Td>
                    <Table.Td>{row.nama}</Table.Td>
                    <Table.Td>{row.nip}</Table.Td>
                    <Table.Td>{row.jabatan}</Table.Td>
                    <Table.Td>{row.unit_kerja}</Table.Td>
                    <Table.Td>
                      {row.tgl_terbit
                        ? new Date(row.tgl_terbit).toLocaleDateString("id-ID", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                          })
                        : "-"}
                    </Table.Td>
                    <Table.Td>
                      {row.tgl_expired
                        ? new Date(row.tgl_expired).toLocaleDateString("id-ID", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                          })
                        : "-"}
                    </Table.Td>
                    <Table.Td
                      style={{
                        color: row.status === "Aktif" ? "green" : "red",
                        fontWeight: "bold",
                      }}
                    >
                      {row.status}
                    </Table.Td>
                    <Table.Td>
                      <Group gap="xs">
                        <Button
                          size="xs"
                          color="yellow"
                          variant="light"
                          leftSection={<IconEdit size={14} />}
                          onClick={() => handleEdit(row)}
                        >
                          Edit
                        </Button>
                        <Button
                          size="xs"
                          color="red"
                          variant="light"
                          leftSection={<IconTrash size={14} />}
                          onClick={() => handleDelete(row.id)}
                        >
                          Hapus
                        </Button>
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                ))
              )}
            </Table.Tbody>
          </Table>
        </div>
        {/* 🔽 PAGINATION BUTTONS */}
<Group justify="center" mt="lg">
  <Button
    variant="outline"
    disabled={currentPage === 1}
    onClick={() => setCurrentPage(currentPage - 1)}
  >
    Prev
  </Button>

  <Text fw={600} mx="md">
     {currentPage} dari {totalPages}
  </Text>

  <Button
    variant="outline"
    disabled={currentPage === totalPages}
    onClick={() => setCurrentPage(currentPage + 1)}
  >
    Next
  </Button>
</Group>

      </Card>

      {/* 🔹 Modal Form */}
      <Modal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editMode ? "Edit Data TTE" : "Tambah Data TTE"}
        size="lg"
        centered
      >
        <Stack>
          <TextInput
            label="Nama"
            placeholder="Masukkan nama lengkap"
            value={formData.nama}
            onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
          />
          <TextInput
            label="NIP"
            placeholder="Masukkan NIP"
            value={formData.nip}
            onChange={(e) => setFormData({ ...formData, nip: e.target.value })}
          />
          <TextInput
            label="Jabatan"
            placeholder="Masukkan jabatan"
            value={formData.jabatan}
            onChange={(e) => setFormData({ ...formData, jabatan: e.target.value })}
          />
          <Select
            label="Unit Kerja"
            placeholder="Pilih unit kerja"
            data={CATEGORY_OPTIONS}
            value={formData.unit_kerja}
            onChange={(val) => setFormData({ ...formData, unit_kerja: val })}
          />
          <Group grow>
            <DatePickerInput
              label="Tanggal Terbit"
              value={formData.tgl_terbit}
              onChange={(val) => setFormData({ ...formData, tgl_terbit: val })}
            />
            <DatePickerInput
              label="Tanggal Expired"
              value={formData.tgl_expired}
              onChange={(val) => setFormData({ ...formData, tgl_expired: val })}
            />
          </Group>

          <Group justify="flex-end" mt="md">
            <Button color="blue" onClick={handleSimpanData}>
              {editMode ? "Perbarui" : "Simpan"}
            </Button>
            <Button variant="light" color="gray" onClick={() => setModalOpen(false)}>
              Batal
            </Button>
          </Group>
        </Stack>
      </Modal>
    </>
  );
}
