import React, { useState } from "react";
import {
  Container,
  Text,
  TextInput,
  Button,
  Card,
  Stack,
  Badge,
  Loader,
  Group,
  ThemeIcon,
  Alert,
  Box,
  Timeline,
  Divider,
} from "@mantine/core";

import {
  IconSearch,
  IconTicket,
  IconCheck,
  IconAlertCircle,
  IconCalendarCheck,
  IconFileDescription,
} from "@tabler/icons-react";

export default function StatusPage() {
  const [ticketCode, setTicketCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [statusResult, setStatusResult] = useState(null);

  const primaryColor = "blue";

  const handleSearch = async () => {
    if (!ticketCode) {
      alert("Mohon masukkan Kode Tiket.");
      return;
    }

    setIsLoading(true);
    setStatusResult(null);

    try {
      const res = await fetch(
        `http://localhost:5000/api/pengaduan/status/${ticketCode}`
      );

      if (!res.ok) {
        setStatusResult({
          status: "Tidak Ditemukan",
          color: "red",
          error: true,
        });
        setIsLoading(false);
        return;
      }

      const data = await res.json();
      const progressMapping = [
        {
          title: "Pengaduan Diterima",
          time: data.createdAt,
          status: "complete",
        },
        {
          title: "Sedang Diproses Teknis",
          time: "", 
          status:
            data.status === "Diproses" || data.status === "Selesai"
              ? "complete"
              : "pending",
        },
        {
          title: "Menunggu Konfirmasi User",
          time: "",
          status: data.status === "Selesai" ? "complete" : "pending",
        },
        {
          title: "Diselesaikan",
          time: data.completedAt || "",
          status: data.status === "Selesai" ? "complete" : "pending",
        },
      ];

      setStatusResult({
        nomor: data.nomorTiket,
        tanggalPengaduan: new Date(data.createdAt).toLocaleDateString(
          "id-ID"
        ),
        kategori: data.kategori || data.type || "-",  
        status: data.status,
        color:
          data.status === "Selesai"
            ? "green"
            : data.status === "Diproses"
            ? "orange"
            : "gray",
        solusi: data.solusi || null, 
        progress: progressMapping,
      });
    } catch (error) {
      setStatusResult({
        status: "Tidak Ditemukan",
        color: "red",
        error: true,
      });
    }

    setIsLoading(false);
  };

  const renderStatusCard = () => {
    if (!statusResult) return null;

    if (statusResult.error) {
      return (
        <Alert
          icon={<IconAlertCircle size={20} />}
          title="Tiket Tidak Ditemukan"
          color="red"
          mt="xl"
        >
          Kode tiket <b>{ticketCode}</b> tidak ditemukan dalam sistem.
        </Alert>
      );
    }

    const getStatusBadge = (status) => {
      switch (status) {
        case "Selesai":
          return (
            <Badge color="green" size="lg" variant="filled">
              SELESAI
            </Badge>
          );
        case "Diproses":
          return (
            <Badge color="orange" size="lg" variant="filled">
              SEDANG DIPROSES
            </Badge>
          );
        default:
          return (
            <Badge color="gray" size="lg" variant="filled">
              BARU
            </Badge>
          );
      }
    };

    return (
      <Card shadow="sm" radius="md" p="xl" withBorder mt="xl">
        <Group position="apart">
          <Text fw={700} fz="lg" color={primaryColor}>
            Nomor Tiket: {statusResult.nomor}
          </Text>
          {getStatusBadge(statusResult.status)}
        </Group>

        <Divider my="sm" />

        <Stack spacing="xs">
          <Group spacing={6}>
            <ThemeIcon size="sm" color="gray" variant="light">
              <IconCalendarCheck size={14} />
            </ThemeIcon>
            <Text size="sm">
              Tanggal Pengaduan: {statusResult.tanggalPengaduan}
            </Text>
          </Group>

          <Group spacing={6}>
            <ThemeIcon size="sm" color="gray" variant="light">
              <IconFileDescription size={14} />
            </ThemeIcon>
            <Text size="sm">Kategori: {statusResult.kategori}</Text>
          </Group>
        </Stack>

        <Divider my="md" label="Progress Pengaduan" labelPosition="center" />

        <Box mx="md">
          <Timeline bulletSize={20} lineWidth={2}>
            {statusResult.progress.map((item, i) => (
              <Timeline.Item
                key={i}
                title={item.title}
                bullet={
                  item.status === "complete" ? (
                    <IconCheck size={12} />
                  ) : item.status === "current" ? (
                    <Loader size={12} />
                  ) : null
                }
                color={
                  item.status === "complete"
                    ? "green"
                    : item.status === "current"
                    ? "blue"
                    : "gray"
                }
                lineVariant={item.status === "pending" ? "dashed" : "solid"}
              >
                {item.time && (
                  <Text c="dimmed" size="xs">
                    {item.time}
                  </Text>
                )}
              </Timeline.Item>
            ))}
          </Timeline>
        </Box>

        {statusResult.solusi && (
          <Alert
            icon={<IconCheck size={16} />}
            title="Solusi"
            color="teal"
            mt="xl"
          >
            {statusResult.solusi}
          </Alert>
        )}
      </Card>
    );
  };

  return (
    <Container size="sm" py={50}>
      <Card
        shadow="xl"
        radius="lg"
        p="xl"
        withBorder
        style={{ borderTop: "6px solid blue" }}
      >
        <Group position="center">
          <ThemeIcon size="lg" radius="xl" color={primaryColor}>
            <IconTicket size={24} />
          </ThemeIcon>
        </Group>

        <Text fw={700} fz="xl" ta="center" color={primaryColor}>
          Lacak Status Pengaduan TTE
        </Text>

        <Text c="dimmed" ta="center" mt={5} mb="lg">
          Masukkan kode tiket untuk melihat perkembangan status pengaduan Anda
        </Text>

        <Stack spacing="md">
          <TextInput
            label="Kode Tiket Pengaduan"
            placeholder="Contoh: TICKET-20250112-ABCD12"
            leftSection={<IconSearch size={18} />}
            value={ticketCode}
            onChange={(e) => setTicketCode(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />

          <Button
            fullWidth
            onClick={handleSearch}
            loading={isLoading}
            loaderProps={{ type: "dots" }}
          >
            {isLoading ? "Mencari..." : "Cek Status"}
          </Button>
        </Stack>
      </Card>

      {renderStatusCard()}
    </Container>
  );
}
