import { Container, Text, TextInput, PasswordInput, Button, Card, Stack } from "@mantine/core";
import { IconUser, IconMail, IconLock } from "@tabler/icons-react";

export default function RegisterPage() {
  return (
    <Container size="xs" py={50}>
      <Card shadow="md" radius="lg" p="xl" withBorder>
        <Text fw={700} fz="xl" ta="center" mb="md">Daftar Akun Baru</Text>

        <Stack spacing="md">
          <TextInput label="Nama Lengkap" placeholder="Masukkan nama anda" leftSection={<IconUser size={18} />} />

          <TextInput label="Email" placeholder="nama@email.com" leftSection={<IconMail size={18} />} />

          <PasswordInput label="Kata Sandi" placeholder="••••••••" leftSection={<IconLock size={18} />} />

          <Button fullWidth radius="md" color="blue">
            Buat Akun
          </Button>
        </Stack>
      </Card>
    </Container>
  );
}
