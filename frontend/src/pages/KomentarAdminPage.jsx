import React, { useState, useEffect } from "react";
import {
  Container,
  Table,
  Text,
  Button,
  Modal, 
  Textarea,
  Group,
  ActionIcon,
  Title,
  ScrollArea,
  Box,
  rem, 
  Paper, 
} from "@mantine/core";
import { IconTrash } from "@tabler/icons-react"; 
import { notifications } from "@mantine/notifications";
import Navbar from "../components/Navbar";
import dayjs from "dayjs";
import "dayjs/locale/id";
dayjs.locale("id"); 

export default function KomentarAdminPage() {
  const [komentar, setKomentar] = useState([]);


  const fetchKomentar = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/komentar");
      const data = await res.json();
      setKomentar(data);
    } catch (err) {
      console.error(err);
      notifications.show({
        title: "Error",
        message: "Gagal mengambil data komentar",
        color: "red",
      });
    }
  };

  useEffect(() => {
    fetchKomentar();
  }, []);


  const handleDelete = async (id) => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus komentar ini secara permanen?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/komentar/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      notifications.show({
        title: "Berhasil Dihapus",
        message: data.message,
        color: "teal",
      });

      fetchKomentar();
    } catch (err) {
      console.error(err);
      notifications.show({
        title: "❌ Error",
        message: "Gagal menghapus komentar",
        color: "red",
      });
    }
  };

  const formatTanggal = (dateString) => {
    return dayjs(dateString).format("DD MMM YYYY, HH:mm");
  };

  const rows = komentar.map((kom, index) => (
    <Table.Tr key={kom.id}>
      <Table.Td style={{ width: rem(40) }}>{index + 1}</Table.Td>
      <Table.Td>
        <Text fw={500}>{kom.nama}</Text>
        <Text fz="xs" c="dimmed">{kom.email}</Text>
      </Table.Td>
      <Table.Td style={{ maxWidth: 400 }}>
        <Text lineClamp={3} fz="sm">{kom.isiKomentar}</Text>
      </Table.Td>
      <Table.Td style={{ width: rem(180) }}>
        <Text fz="sm" c="dimmed">
            {formatTanggal(kom.created_at)}
        </Text>
      </Table.Td>
      <Table.Td style={{ textAlign: "center", width: rem(80) }}>
        {/* Hanya menyisakan tombol Hapus */}
        <ActionIcon 
          color="red" 
          variant="light" 
          size="lg"
          onClick={() => handleDelete(kom.id)}
          title="Hapus Komentar"
        >
          <IconTrash size={20} />
        </ActionIcon>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <>
      <Navbar /> 
      
      <Box pt={80} pb={40} style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
        <Container size="xl">
            <Title order={2} mb="xs" c="indigo.7" fw={700}>Kelola Komentar Pengguna</Title>
            <Text c="dimmed" mb="xl">Daftar semua komentar yang masuk dari pengguna.</Text>

            <Paper shadow="xl" p={{ base: "md", sm: "xl" }} radius="lg" withBorder>
                <ScrollArea>
                    <Table.ScrollContainer minWidth={800}>
                        <Table 
                            striped 
                            highlightOnHover 
                            verticalSpacing="md" 
                            withTableBorder 
                            withColumnBorders 
                        >
                            <Table.Thead style={{ background: "#f1f3f5" }}>
                                <Table.Tr>
                                    <Table.Th style={{ width: rem(40) }}>No</Table.Th>
                                    <Table.Th>Pengirim</Table.Th>
                                    <Table.Th>Isi Komentar</Table.Th>
                                    <Table.Th style={{ width: rem(180) }}>Tanggal Dibuat</Table.Th>
                                    <Table.Th style={{ textAlign: "center", width: rem(80) }}>Aksi</Table.Th>
                                </Table.Tr>
                            </Table.Thead>

                            <Table.Tbody>
                                {komentar.length > 0 ? (
                                    rows
                                ) : (
                                    <Table.Tr>
                                        <Table.Td colSpan={5} style={{ textAlign: "center", color: "#888" }}>
                                            Tidak ada data komentar yang ditemukan.
                                        </Table.Td>
                                    </Table.Tr>
                                )}
                            </Table.Tbody>
                        </Table>
                    </Table.ScrollContainer>
                </ScrollArea>
            </Paper>
        </Container>

        {/* Modal Edit sudah tidak digunakan, namun jika Anda ingin menambahkan Modal Konfirmasi Hapus yang lebih interaktif: */}
        {/* <Modal opened={...} onClose={...} title="Konfirmasi Hapus">...</Modal> */}
      </Box>
    </>
  );
}