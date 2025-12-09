import {
  Box,
  Title,
  Text,
  Paper,
  Group,
  rem,
  Divider,
  Button,
  TextInput,
  PasswordInput,
  FileButton,
  Avatar,
  Stack,
  Image,
  Loader,
  Alert,
} from "@mantine/core";
import {
  IconUserEdit,
  IconUpload,
  IconSignature,
  IconClock,
  IconCheck,
  IconAlertCircle,
} from "@tabler/icons-react";
import { useForm } from "@mantine/form";
import { useEffect, useState } from "react";
import { notifications } from "@mantine/notifications";
import Navbar from "../components/Navbar";

export default function AdminProfileEdit() {
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState("");
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const loggedInAdminId = localStorage.getItem("currentAdminId");
  const idToFetch = loggedInAdminId ? parseInt(loggedInAdminId) : null; 

  const form = useForm({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      nip: "",
      role: "",
      institution: "",
      address: "",
      profilePicture: "",
      signature: "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    if (!idToFetch) {
      setError("Admin ID tidak ditemukan. Harap login kembali untuk mengakses profil.");
      setLoading(false);
      return;
    }

    const fetchProfile = async () => {
      try {
        setLoading(true); 
        const response = await fetch(
          `http://localhost:5000/api/admin/profile/${idToFetch}` 
        );
        const data = await response.json();
        console.log("RAW RESPONSE:", data);

        if (response.ok && data && typeof data === "object") {
          const profile = data.data || {};

          const cleaned = Object.fromEntries(
            Object.entries(profile).map(([key, value]) => {
              if (
                (key === "profilePicture" || key === "signature") &&
                (value === null || value === "null")
              ) {
                return [key, ""];
              }
              return [key, value ?? ""];
            })
          );

          form.setValues(cleaned);
          setLastUpdated(new Date().toLocaleString("id-ID"));
          setError(null); 
        } else {
          setError(data?.message || "Gagal memuat data profil. Pastikan server API berjalan.");
        }
      } catch (err) {
        console.error("FETCH ERROR:", err);
        setError(`Fetch error: Gagal terhubung ke server atau kesalahan jaringan: ${err.message}`);
      } finally {
        setLoading(false); 
      }
    };

    fetchProfile();
  }, [idToFetch]); 

  const handleFileUpload = (file, field) => {
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        form.setFieldValue(field, e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };



const handleSubmit = async (values) => {
  setMessage(null);
  setError(null);

  if (values.newPassword && values.newPassword !== values.confirmPassword) {
    setError("Kata sandi baru dan konfirmasi tidak cocok.");
    notifications.show({
      title: "Gagal!",
      message: "Kata sandi baru dan konfirmasi tidak cocok.",
      color: "red",
      icon: <IconAlertCircle size={18} />,
    });
    return;
  }

  if (!idToFetch) {
    setError("Admin ID tidak ditemukan.");
    return;
  }

  try {
    
    if (values.newPassword) {
      const passResponse = await fetch(
        `http://localhost:5000/api/admin/password/${idToFetch}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            currentPassword: values.currentPassword,
            newPassword: values.newPassword,
          }),
        }
      );

      const passData = await passResponse.json();

      if (!passResponse.ok) {
        setError(passData.message || "Gagal memperbarui password.");
        notifications.show({
          title: "Gagal!",
          message: passData.message || "Gagal memperbarui password.",
          color: "red",
          icon: <IconAlertCircle size={18} />,
        });
        return; 
      }
    }


    const profileResponse = await fetch(
      `http://localhost:5000/api/admin/profile/${idToFetch}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          confirmPassword: undefined,
          currentPassword: undefined,
          newPassword: undefined,
        }),
      }
    );

    const profileData = await profileResponse.json();

    if (!profileResponse.ok) {
      setError(profileData.message || "Gagal memperbarui profil.");
      notifications.show({
        title: "Gagal!",
        message: profileData.message || "Gagal memperbarui profil.",
        color: "red",
        icon: <IconAlertCircle size={18} />,
      });
      return;
    }

    
    setMessage("Profil berhasil diperbarui!");

    form.setFieldValue("currentPassword", "");
    form.setFieldValue("newPassword", "");
    form.setFieldValue("confirmPassword", "");

    notifications.show({
      title: "Berhasil!",
      message: "Profil berhasil diperbarui",
      color: "green",
      icon: <IconCheck size={18} />,
    });

    const updatedProfile = {
      name: form.values.name,
      email: form.values.email,
      profilePicture: form.values.profilePicture,
    };

    localStorage.setItem("adminProfile", JSON.stringify(updatedProfile));
    window.dispatchEvent(
      new CustomEvent("adminProfileUpdated", { detail: updatedProfile })
    );
  } catch (err) {
    console.error("UPDATE ERROR:", err);
    setError("Gagal terhubung ke server.");
  }
};



  if (!idToFetch && !loading) {
    return (
        <Box p="xl" style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
            <Navbar />
            <Paper shadow="md" p="xl" radius="md" withBorder style={{ maxWidth: 800, margin: "auto", marginTop: '50px' }}>
                <Alert icon={<IconAlertCircle size={18} />} color="orange" title="Akses Ditolak">
                    {error || "Anda tidak memiliki sesi login yang valid. Harap login."}
                </Alert>
            </Paper>
        </Box>
    );
  }

  if (loading) {
    return (
      <Box
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#f8f9fa"
        }}
      >
        <Loader color="indigo" size="lg" />
        <Text mt="md" c="dimmed">Memuat data profil...</Text>
      </Box>
    );
  }

  return (
    <>
      <Navbar />
      <Box p="xl" style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
        <Paper
          shadow="md"
          p="xl"
          radius="md"
          withBorder
          style={{ maxWidth: 800, margin: "auto" }}
        >
          <Group justify="space-between" align="center" mb="lg">
            <Title order={2} fw={700} c="indigo.7">
              <IconUserEdit
                style={{ verticalAlign: "middle", marginRight: rem(8) }}
              />{" "}
              Edit Profil Admin 
            </Title>
          </Group>

          {message && (
            <Alert icon={<IconCheck size={16} />} color="green" mb="md">
              {message}
            </Alert>
          )}
          {error && (
            <Alert icon={<IconAlertCircle size={16} />} color="red" mb="md">
              {error}
            </Alert>
          )}

          <form onSubmit={form.onSubmit(handleSubmit)}>
            {/* Foto Profil */}
            <Group mb="xl" justify="center">
              <Stack align="center" gap="xs">
                <Avatar
                  src={form.values.profilePicture || ""}
                  size={100}
                  radius={100}
                >
                  {form.values.name
                    ? form.values.name.charAt(0)
                    : <IconUserEdit size={48} />}
                </Avatar>
                <FileButton
                  onChange={(file) => handleFileUpload(file, "profilePicture")}
                  accept="image/png,image/jpeg"
                >
                  {(props) => (
                    <Button
                      {...props}
                      leftSection={<IconUpload size={16} />}
                      variant="light"
                      color="indigo"
                      size="xs"
                    >
                      Ganti Foto Profil
                    </Button>
                  )}
                </FileButton>
              </Stack>
            </Group>

            <Divider label="Informasi Akun" labelPosition="center" my="md" />

            <TextInput
              label="Nama Lengkap"
              {...form.getInputProps("name")}
              mb="md"
              required
            />
            <TextInput
              label="Email"
              {...form.getInputProps("email")}
              mb="md"
              required
            />
            <TextInput label="Telepon" {...form.getInputProps("phone")} mb="md" />
            <TextInput label="NIP" {...form.getInputProps("nip")} mb="md" />
            <TextInput label="Jabatan" {...form.getInputProps("role")} mb="md" />
            <TextInput
              label="Instansi"
              {...form.getInputProps("institution")}
              mb="md"
            />
            <TextInput
              label="Alamat"
              {...form.getInputProps("address")}
              mb="md"
            />

            {/* Tanda Tangan */}
            <Divider label="Tanda Tangan Digital" labelPosition="center" my="md" />
            <Group mb="lg" justify="center">
              <Stack align="center" gap="xs">
                {form.values.signature ? (
                  <Image
                    src={form.values.signature}
                    alt="Tanda tangan"
                    w={150}
                    radius="md"
                    fit="contain"
                    style={{ border: "1px solid #ccc" }}
                  />
                ) : (
                  <Text c="dimmed" size="sm">
                    Belum ada tanda tangan
                  </Text>
                )}

                <FileButton
                  onChange={(file) => handleFileUpload(file, "signature")}
                  accept="image/png,image/jpeg"
                >
                  {(props) => (
                    <Button
                      {...props}
                      leftSection={<IconSignature size={16} />}
                      variant="light"
                      color="indigo"
                      size="xs"
                    >
                      Upload Tanda Tangan
                    </Button>
                  )}
                </FileButton>
              </Stack>
            </Group>

            {/* Kata Sandi */}
            <Divider label="Ubah Kata Sandi" labelPosition="center" my="md" />
            <PasswordInput
              label="Kata Sandi Lama"
              {...form.getInputProps("currentPassword")}
              mb="md"
              description="Isi hanya jika Anda ingin mengubah kata sandi."
            />
            <PasswordInput
              label="Kata Sandi Baru"
              {...form.getInputProps("newPassword")}
              mb="md"
            />
            <PasswordInput
              label="Konfirmasi Kata Sandi Baru"
              {...form.getInputProps("confirmPassword")}
              mb="md"
            />

            <Divider label="Status" labelPosition="center" my="md" />
            <Group>
              <IconClock size={18} color="gray" />
              <Text size="sm" c="dimmed">
                Terakhir diperbarui: <strong>{lastUpdated}</strong>
              </Text>
            </Group>

            <Group justify="flex-end" mt="xl">
              <Button
                type="submit"
                color="indigo"
                leftSection={<IconCheck size={20} />}
                size="md"
              >
                Simpan Perubahan
              </Button>
            </Group>
          </form>
        </Paper>
      </Box>
    </>
  );
}