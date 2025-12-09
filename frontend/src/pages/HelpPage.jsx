import React, { useState } from "react";
import {
Container,
Text,
Stack,
Accordion,
Box,
Title,
Divider,
ThemeIcon,
Group,
Button,
TextInput,
Textarea,
Card,
Affix,
Transition,
ActionIcon,
} from "@mantine/core";

import {
IconHelp,
IconAlertTriangle,
IconCertificate,
IconSettings,
IconSend,
IconUser,
IconMail,
IconMessageCircle,
IconBrandWhatsapp,
} from "@tabler/icons-react";

import { notifications } from "@mantine/notifications";

export default function HelpPage() {
const primaryColor = "blue";
const whatsappNumber = "6282120120516";
const whatsappLink = `https://wa.me/${whatsappNumber}`;

const [commentForm, setCommentForm] = useState({
name: "",
email: "",
comment: "",
});

const handleCommentChange = (key, value) => {
setCommentForm((prev) => ({ ...prev, [key]: value }));
};

const handleSubmitComment = async () => {
if (!commentForm.name || !commentForm.email || !commentForm.comment) {
notifications.show({
title: "Gagal Mengirim",
message: "Semua kolom wajib diisi.",
color: "red",
icon: <IconAlertTriangle size={18} />,
});
return;
}


try {
  const res = await fetch("http://localhost:5000/api/komentar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nama: commentForm.name,
      email: commentForm.email,
      isiKomentar: commentForm.comment,
    }),
  });

  const result = await res.json();

  if (!res.ok) throw new Error(result.message || "Gagal mengirim komentar");

  notifications.show({
    title: "Komentar Terkirim!",
    message: "Terima kasih atas masukan Anda.",
    color: "teal",
    icon: <IconSend size={18} />,
  });

  setCommentForm({ name: "", email: "", comment: "" });
} catch (err) {
  notifications.show({
    title: "Gagal Mengirim",
    message: err.message,
    color: "red",
    icon: <IconAlertTriangle size={18} />,
  });
}


};

const faqData = [
{
category: "Proses Pengaduan & Pelacakan",
icon: IconSend,
items: [
{
question: "Bagaimana cara membuat pengaduan?",
answer:
"Anda dapat membuat pengaduan melalui menu 'Laporkan Sekarang'. Pastikan mengisi semua kolom wajib agar diproses lebih cepat.",
},
{
question: "Apa fungsi Nomor Tiket (TTE-YYYY-XXXXX)?",
answer:
"Nomor tiket adalah kode unik untuk melacak status laporan melalui menu 'Lacak Status Pengaduan'.",
},
{
question: "Berapa lama waktu penanganan pengaduan?",
answer:
"Waktu dapat berbeda sesuai kompleksitas masalah. Silakan cek status secara berkala menggunakan nomor tiket.",
},
],
},
{
category: "Akun dan Sertifikat Digital",
icon: IconCertificate,
items: [
{
question: "PIN TTE lupa atau terblokir?",
answer:
"Laporkan melalui kategori 'Masalah Akun'. Kami akan membantu reset PIN dan mengirim PIN sementara ke email Anda.",
},
{
question: "Sertifikat digital kedaluwarsa?",
answer:
"Masa berlaku 2 tahun. Hubungi admin instansi atau ajukan pembaruan melalui pengaduan TTE.",
},
{
question: "Bisakah TTE dipakai di luar aplikasi instansi?",
answer:
"Tergantung integrasi aplikasi. Konsultasikan melalui pengaduan untuk info lebih lanjut.",
},
],
},
{
category: "Masalah Teknis TTE",
icon: IconSettings,
items: [
{
question: "TTE gagal dengan pesan error?",
answer:
"Screenshot pesan error dan lampirkan dalam pengaduan agar tim teknis bisa menganalisis masalah.",
},
{
question: "Dokumen berstatus 'Invalid' setelah TTE?",
answer:
"Kemungkinan dokumen berubah setelah ditandatangani. Laporkan dan sertakan nomor dokumen.",
},
{
question: "Dokumen pending terus?",
answer:
"Periksa koneksi internet. Jika lebih dari 30 menit, laporkan beserta nomor dokumen.",
},
],
},
];

const renderFaqCategories = faqData.map((category, index) => ( <Box key={index} mb="xl"> <Group mb="md" spacing="xs"> <ThemeIcon size="lg" radius="xl" color={primaryColor} variant="light">
<category.icon size={24} /> </ThemeIcon>


    <Title order={3} fw={700} style={{ color: primaryColor }}>
      {category.category}
    </Title>
  </Group>

  <Accordion variant="separated" radius="md" defaultValue={category.items[0].question}>
    {category.items.map((item, idx) => (
      <Accordion.Item key={idx} value={item.question}>
        <Accordion.Control>
          <Group spacing="xs">
            <IconHelp size={18} color="teal" />
            <Text fw={600}>{item.question}</Text>
          </Group>
        </Accordion.Control>

        <Accordion.Panel>
          <Text
            c="dimmed"
            fz="sm"
            pl="xl"
            style={{ borderLeft: "3px solid var(--mantine-color-gray-2)" }}
          >
            {item.answer}
          </Text>
        </Accordion.Panel>
      </Accordion.Item>
    ))}
  </Accordion>

  <Divider mt="xl" />
</Box>


));

return ( <Container size="lg" py={40}> <Title order={1} fw={800} fz={36} ta="center" color={primaryColor} mb="xs">
Pusat Bantuan Sistem Tanda Tangan Elektronik </Title>


  <Text fz="lg" c="dimmed" ta="center" mb="xl">
    Temukan jawaban cepat untuk pertanyaan umum seputar pengaduan dan layanan TTE.
  </Text>

  <Divider my="xl" />
  <Stack spacing="xl">{renderFaqCategories}</Stack>

  <Divider
    my="xl"
    label={<Title order={3} c="dimmed">Tinggalkan Komentar</Title>}
    labelPosition="center"
  />

  <Card shadow="lg" radius="lg" p="xl" withBorder className="w-full max-w-lg mx-auto">
    <Text fw={700} fz="lg" mb="md">
      Ajukan Pertanyaan atau Berikan Feedback
    </Text>

    <Stack spacing="md">
      <TextInput
        label="Nama Anda"
        placeholder="Masukkan nama lengkap"
        leftSection={<IconUser size={18} />}
        radius="md"
        withAsterisk
        value={commentForm.name}
        onChange={(e) => handleCommentChange("name", e.target.value)}
      />

      <TextInput
        label="Email (Gmail)"
        placeholder="contoh@gmail.com"
        leftSection={<IconMail size={18} />}
        radius="md"
        type="email"
        withAsterisk
        value={commentForm.email}
        onChange={(e) => handleCommentChange("email", e.target.value)}
      />

      <Textarea
        label="Komentar / Pertanyaan"
        placeholder="Tuliskan pertanyaan Anda..."
        leftSection={<IconMessageCircle size={18} />}
        minRows={4}
        radius="md"
        withAsterisk
        value={commentForm.comment}
        onChange={(e) => handleCommentChange("comment", e.target.value)}
      />

      <Button
        leftSection={<IconSend size={18} />}
        color={primaryColor}
        radius="md"
        onClick={handleSubmitComment}
      >
        Kirim Komentar
      </Button>
    </Stack>
  </Card>

  <Affix position={{ bottom: 30, right: 30 }}>
    <Transition transition="slide-up" mounted>
      {(transitionStyles) => (
        <ActionIcon
          component="a"
          href={whatsappLink}
          target="_blank"
          variant="filled"
          size="xl"
          radius="xl"
          color="green"
          style={{
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
            ...transitionStyles,
          }}
        >
          <IconBrandWhatsapp size={32} />
        </ActionIcon>
      )}
    </Transition>
  </Affix>
</Container>


);
}
