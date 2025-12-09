import React, { useState } from "react";
import {
  Container,
  Text,
  TextInput,
  Button,
  Card,
  Stack,
  ThemeIcon,
  Group,
  Textarea,
  Select,
  Alert,
  Badge,
  Timeline,
  Loader,
  Box,
  Divider,
  FileInput,
  Image
} from "@mantine/core";

import {
  IconSend,
  IconTicket,
  IconUser,
  IconMail,
  IconId,
  IconSettings,
  IconFileDescription,
  IconCircleCheck,
  IconAlertCircle,
  IconCheck,
  IconClock,
  IconUpload,
} from "@tabler/icons-react";

export default function LaporanPengaduanPage() {
  const primaryColor = "red";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  const [formData, setFormData] = useState({
    nama: "",
    nikNip: "",
    email: "",
    kategori: null,
    deskripsi: "",
    buktiFoto: null,
    previewFoto: null,
  });

  const handleFormChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const categoryData = [
    { value: "lupa_pin", label: "Masalah Akun (Lupa PIN/Terblokir)" },
    { value: "gagal_tte", label: "Gagal Proses Tanda Tangan" },
    { value: "sertifikat_expired", label: "Sertifikat Kedaluwarsa" },
    { value: "validasi_dokumen", label: "Masalah Validasi Dokumen" },
    { value: "lainnya", label: "Lainnya" },
  ];

  const getCategoryLabel = (value) => {
    return categoryData.find((item) => item.value === value)?.label;
  };

  
  
  const handleSubmit = async () => {
    const requiredFields = ["nama", "nikNip", "email", "kategori", "deskripsi"];
    const isValid = requiredFields.every(
      (field) => formData[field] && String(formData[field]).length > 0
    );
    if (!isValid) {
      setSubmissionResult({
        type: "error",
        message: "Mohon lengkapi semua data wajib (*)",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmissionResult(null);

    try {
      const bodyForm = new FormData();
      bodyForm.append("nama", formData.nama);
bodyForm.append("nikNip", formData.nikNip);
bodyForm.append("email", formData.email);
bodyForm.append("kategori", formData.kategori);
bodyForm.append("deskripsi", formData.deskripsi);
      if (formData.buktiFoto) {
        bodyForm.append("buktiFoto", formData.buktiFoto);
      }

const response = await fetch("http://localhost:5000/api/pengaduan/submit", {
        method: "POST",
        body: bodyForm,
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Gagal mengirim pengaduan");

      setSubmissionResult({
        type: "success",
        nomorTiket: data.nomorTiket,
        tanggalPengaduan: data.created_at,
        kategori: getCategoryLabel(data.kategori),
        status: data.status,
        foto: data.buktiFoto,
        progress: [
          { title: "Pengaduan Diterima", status: "complete" },
          { title: "Sedang Diproses Teknis", status: "current" },
          { title: "Menunggu Konfirmasi Admin", status: "pending" },
          { title: "Diselesaikan", status: "pending" },
        ],
      });
    } catch (err) {
      setSubmissionResult({ type: "error", message: err.message });
    } finally {
      setIsSubmitting(false);
    }
  };

 
  const handleFileChange = (file) => {
    handleFormChange("buktiFoto", file);
    if (file) {
      const reader = new FileReader();
      reader.onload = () => handleFormChange("previewFoto", reader.result);
      reader.readAsDataURL(file);
    } else {
      handleFormChange("previewFoto", null);
    }
  };

 
  const renderStatusDisplay = () => {
    if (!submissionResult || submissionResult.type !== "success") return null;

    const { nomorTiket, tanggalPengaduan, kategori, status, progress } =
      submissionResult;

    return (
      <Card shadow="sm" radius="md" p="xl" withBorder mt="xl">
        <Alert
          icon={<IconCircleCheck size={20} />}
          title="Laporan Berhasil Dikirim!"
          color="green"
          mb="lg"
        >
          <Text>Pengaduan Anda telah masuk ke sistem.</Text>
          <Text fw={700}>Nomor Tiket: {nomorTiket}</Text>
        </Alert>

        <Group justify="space-between">
          <Text fw={700}>Status: {status}</Text>
          <Badge
            color={status === "Selesai" ? "green" : "orange"}
            size="lg"
            variant="filled"
          >
            {status.toUpperCase()}
          </Badge>
        </Group>

        <Divider my="md" />

        <Stack spacing={5}>
          <Text size="sm">Tanggal Pengaduan: {tanggalPengaduan}</Text>
          <Text size="sm">Kategori: {kategori}</Text>
        </Stack>

        <Divider my="lg" label="Progress" labelPosition="center" />

        <Timeline bulletSize={20} lineWidth={2}>
          {progress.map((p, i) => (
            <Timeline.Item
              key={i}
              title={p.title}
              bullet={
                p.status === "complete" ? (
                  <IconCheck size={14} />
                ) : p.status === "current" ? (
                  <Loader size={14} />
                ) : null
              }
              color={
                p.status === "complete"
                  ? "green"
                  : p.status === "current"
                  ? "blue"
                  : "gray"
              }
            />
          ))}
        </Timeline>
      </Card>
    );
  };

  
  return (
    <Container size="sm" py={40}>
      <Card shadow="xl" radius="lg" p="xl" withBorder>
        <Group justify="center">
          <ThemeIcon size="lg" radius="xl" color={primaryColor}>
            <IconSend size={22} />
          </ThemeIcon>
        </Group>

        <Text fw={700} ta="center" fz="xl" color={primaryColor}>
          Formulir Pengaduan
        </Text>

        {!submissionResult || submissionResult.type !== "success" ? (
          <>
            {submissionResult && submissionResult.type === "error" && (
              <Alert
                icon={<IconAlertCircle />}
                title="Gagal"
                color="red"
                mt="md"
              >
                {submissionResult.message}
              </Alert>
            )}

            <Stack mt="lg">
              <TextInput
                label="Nama Lengkap"
                leftSection={<IconUser size={18} />}
                value={formData.nama}
                onChange={(e) => handleFormChange("nama", e.target.value)}
                required
              />

              <TextInput
                label="NIK/NIP"
                leftSection={<IconId size={18} />}
                value={formData.nikNip}
                onChange={(e) => handleFormChange("nikNip", e.target.value)}
                required
              />

              <TextInput
                label="Email"
                type="email"
                leftSection={<IconMail size={18} />}
                value={formData.email}
                onChange={(e) => handleFormChange("email", e.target.value)}
                required
              />

              <Select
                label="Kategori"
                leftSection={<IconSettings size={18} />}
                data={categoryData}
                value={formData.kategori}
                onChange={(value) => handleFormChange("kategori", value)}
                required
              />

              <Textarea
                label="Deskripsi Masalah "
                minRows={4}
                leftSection={<IconFileDescription size={18} />}
                value={formData.deskripsi}
                onChange={(e) => handleFormChange("deskripsi", e.target.value)}
                required
              />

              <FileInput
                label="Bukti Foto (opsional)"
                placeholder="JPG/PNG"
                leftSection={<IconUpload size={18} />}
                accept="image/png,image/jpeg"
                value={formData.buktiFoto}
                onChange={handleFileChange}
              />

              {formData.previewFoto && (
                <Image
                  src={formData.previewFoto}
                  alt="Preview"
                  radius="md"
                  height={120}
                />
              )}

              <Button
                fullWidth
                mt="md"
                color={primaryColor}
                onClick={handleSubmit}
                loading={isSubmitting}
              >
                Kirim Pengaduan
              </Button>
            </Stack>
          </>
        ) : null}
      </Card>

      {submissionResult &&
        submissionResult.type === "success" &&
        renderStatusDisplay()}
    </Container>
  );
}
