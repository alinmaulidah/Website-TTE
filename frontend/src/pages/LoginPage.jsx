import { useState, useRef } from "react";
import {
  TextInput,
  PasswordInput,
  Button,
  Paper,
  Text,
  Title,
  Container,
  LoadingOverlay,
  Stack,
} from "@mantine/core";
import ReCAPTCHA from "react-google-recaptcha";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../contexts/AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaToken, setCaptchaToken] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const captchaRef = useRef();
  const navigate = useNavigate();
  const { setToken } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!captchaToken) {
      setError("Mohon verifikasi reCAPTCHA terlebih dahulu.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
        captcha: captchaToken,
      });

      const token = res.data.token;
      const adminId = res.data.adminId;

      setToken(token);
      localStorage.setItem("token", token);

      if (adminId) {
        localStorage.setItem("currentAdminId", adminId.toString());
      }

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Email atau password salah");
      captchaRef.current.reset(); 
      setCaptchaToken(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container size={420} my={100}>
      <Title align="center" order={2} mb="md" style={{ fontWeight: 400, color: "#1971c2" }}>
        Sistem Informasi TTE Indramayu
      </Title>

      <Text align="center" c="dimmed" size="sm" mb="xl">
        Silakan login untuk melanjutkan ke halaman admin
      </Text>

      <Paper radius="md" withBorder shadow="xl" p="xl" style={{ backgroundColor: "#fff", position: "relative" }}>
        <LoadingOverlay visible={isLoading} blur={2} />

        <form onSubmit={handleSubmit}>
          <Stack>
            <TextInput
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <PasswordInput
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {/* reCAPTCHA */}
            <ReCAPTCHA
              sitekey="6LdnmSAsAAAAAPruZL1S7MnHDgMggI9ll_2aEsz5"
              ref={captchaRef}
              onChange={(token) => setCaptchaToken(token)}
            />

            {error && <Text color="red" size="sm" ta="center">{error}</Text>}

            <Button type="submit" fullWidth mt="md">
              Login
            </Button>
          </Stack>
        </form>
      </Paper>

      <Text align="center" size="xs" mt="lg" c="dimmed">
        © {new Date().getFullYear()} Pemerintah Kabupaten Indramayu
      </Text>
    </Container>
  );
}
