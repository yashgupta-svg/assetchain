import { useEffect, useState } from "react";
import api from "../services/api";

import {
  Alert,
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import {
  AccountTree,
  ArrowForward,
  Cloud,
  CloudDone,
  CloudQueue,
  Dns,
  Hub,
  Security,
  Storage,
} from "@mui/icons-material";

function AWSStatus() {
  const [status, setStatus] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAWSData = async () => {
    try {
      setLoading(true);
      setError("");

      const [statusResponse, servicesResponse] =
        await Promise.all([
          api.get("/aws/status"),
          api.get("/aws/services"),
        ]);

      setStatus(statusResponse.data.aws);
      setServices(servicesResponse.data.services || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load AWS information"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAWSData();
  }, []);

  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
        }}
      >
        <Stack alignItems="center" spacing={2}>
          <CircularProgress size={38} />

          <Typography color="text.secondary">
            Loading AWS status...
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: 1400,
        mx: "auto",
        p: {
          xs: 2,
          md: 4,
        },
      }}
    >
      {/* =========================
          PAGE HEADER
      ========================= */}

      <Stack
        direction={{
          xs: "column",
          sm: "row",
        }}
        justifyContent="space-between"
        alignItems={{
          xs: "flex-start",
          sm: "center",
        }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Stack
            direction="row"
            spacing={1.5}
            alignItems="center"
            sx={{ mb: 1 }}
          >
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "primary.main",
                backgroundColor: "primary.50",
              }}
            >
              <Cloud />
            </Box>

            <Typography
              variant="h4"
              fontWeight={800}
              color="text.primary"
            >
              AWS Status
            </Typography>
          </Stack>

          <Typography
            variant="body1"
            color="text.secondary"
          >
            AWS infrastructure and service status
          </Typography>
        </Box>

        {status && (
          <Chip
            icon={
              status.connected ? (
                <CloudDone />
              ) : (
                <CloudQueue />
              )
            }
            label={
              status.connected
                ? "AWS Connected"
                : "Demo Mode"
            }
            color={
              status.connected
                ? "success"
                : "warning"
            }
            variant="outlined"
            sx={{
              fontWeight: 700,
              px: 0.5,
            }}
          />
        )}
      </Stack>

      {/* =========================
          ERROR
      ========================= */}

      {error && (
        <Alert
          severity="error"
          onClose={() => setError("")}
          sx={{
            mb: 3,
            borderRadius: 2,
          }}
        >
          {error}
        </Alert>
      )}

      {/* =========================
          AWS ENVIRONMENT
      ========================= */}

      {status && (
        <Card
          elevation={0}
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
            mb: 4,
            overflow: "hidden",
          }}
        >
          <CardContent
            sx={{
              p: {
                xs: 2.5,
                md: 3.5,
              },
            }}
          >
            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
              sx={{ mb: 1 }}
            >
              <Cloud color="primary" />

              <Typography
                variant="h6"
                fontWeight={800}
              >
                AWS Environment
              </Typography>
            </Stack>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 3 }}
            >
              Current AWS connection and deployment environment.
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(3, 1fr)",
                },
                gap: 2,
              }}
            >
              <InfoCard
                icon={
                  status.connected ? (
                    <CloudDone />
                  ) : (
                    <CloudQueue />
                  )
                }
                label="Connection"
                value={
                  status.connected
                    ? "CONNECTED"
                    : "DEMO MODE"
                }
                valueColor={
                  status.connected
                    ? "success.main"
                    : "warning.main"
                }
              />

              <InfoCard
                icon={<Cloud />}
                label="Region"
                value={status.region || "N/A"}
              />

              <InfoCard
                icon={<Dns />}
                label="Environment"
                value={status.environment || "N/A"}
              />
            </Box>
          </CardContent>
        </Card>
      )}

      {/* =========================
          AWS SERVICES
      ========================= */}

      <Card
        elevation={0}
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
          mb: 4,
          overflow: "hidden",
        }}
      >
        <CardContent
          sx={{
            p: {
              xs: 2.5,
              md: 3.5,
            },
          }}
        >
          <Stack
            direction="row"
            spacing={1.5}
            alignItems="center"
            sx={{ mb: 1 }}
          >
            <Storage color="primary" />

            <Typography
              variant="h6"
              fontWeight={800}
            >
              AWS Services
            </Typography>
          </Stack>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 3 }}
          >
            AWS services used by the AssetChain platform.
          </Typography>

          {services.length === 0 ? (
            <Stack
              alignItems="center"
              justifyContent="center"
              spacing={1}
              sx={{ py: 6 }}
            >
              <CloudQueue
                sx={{
                  fontSize: 48,
                  color: "text.disabled",
                }}
              />

              <Typography
                variant="h6"
                color="text.secondary"
              >
                No AWS services found
              </Typography>

              <Typography
                variant="body2"
                color="text.disabled"
              >
                No service information is currently available.
              </Typography>
            </Stack>
          ) : (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  lg: "repeat(3, 1fr)",
                },
                gap: 2,
              }}
            >
              {services.map((service) => (
                <ServiceCard
                  key={service.name}
                  service={service}
                />
              ))}
            </Box>
          )}
        </CardContent>
      </Card>

      {/* =========================
          ARCHITECTURE
      ========================= */}

      <Card
        elevation={0}
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <CardContent
          sx={{
            p: {
              xs: 2.5,
              md: 3.5,
            },
          }}
        >
          <Stack
            direction="row"
            spacing={1.5}
            alignItems="center"
            sx={{ mb: 1 }}
          >
            <AccountTree color="primary" />

            <Typography
              variant="h6"
              fontWeight={800}
            >
              AssetChain AWS Architecture
            </Typography>
          </Stack>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 4 }}
          >
            High-level architecture of the AssetChain platform.
          </Typography>

          {/* APPLICATION FLOW */}

          <Typography
            variant="subtitle2"
            fontWeight={700}
            color="text.secondary"
            sx={{ mb: 2 }}
          >
            Application & Blockchain Flow
          </Typography>

          <ArchitectureFlow
            steps={[
              {
                title: "React",
                icon: <AccountTree />,
              },
              {
                title: "ALB",
                icon: <Hub />,
              },
              {
                title: "EC2",
                icon: <Dns />,
              },
              {
                title: "Fabric",
                icon: <Security />,
              },
            ]}
          />

          <Divider sx={{ my: 4 }} />

          {/* DOCUMENT FLOW */}

          <Typography
            variant="subtitle2"
            fontWeight={700}
            color="text.secondary"
            sx={{ mb: 2 }}
          >
            Document Integrity Flow
          </Typography>

          <ArchitectureFlow
            steps={[
              {
                title: "Documents",
                icon: <Storage />,
              },
              {
                title: "S3",
                icon: <Cloud />,
              },
              {
                title: "SHA-256",
                icon: <Security />,
              },
              {
                title: "Fabric",
                icon: <AccountTree />,
              },
            ]}
          />
        </CardContent>
      </Card>
    </Box>
  );
}

/* =========================================================
   INFO CARD
========================================================= */

function InfoCard({
  icon,
  label,
  value,
  valueColor = "text.primary",
}) {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2.5,
        backgroundColor: "grey.50",
        transition: "all 0.2s ease",

        "&:hover": {
          borderColor: "primary.light",
          boxShadow: 1,
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{ mb: 1.5 }}
        >
          <Box
            sx={{
              color: "primary.main",
              display: "flex",
            }}
          >
            {icon}
          </Box>

          <Typography
            variant="caption"
            color="text.secondary"
            fontWeight={700}
          >
            {label}
          </Typography>
        </Stack>

        <Typography
          variant="body1"
          fontWeight={800}
          color={valueColor}
        >
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}

/* =========================================================
   SERVICE CARD
========================================================= */

function ServiceCard({ service }) {
  const status = String(
    service.status || ""
  ).toUpperCase();

  const isHealthy =
    status === "ACTIVE" ||
    status === "RUNNING" ||
    status === "AVAILABLE" ||
    status === "CONNECTED";

  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2.5,
        transition: "all 0.2s ease",

        "&:hover": {
          borderColor: "primary.main",
          boxShadow: 2,
          transform: "translateY(-2px)",
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
          sx={{ mb: 2 }}
        >
          <Stack
            direction="row"
            spacing={1.5}
            alignItems="center"
            minWidth={0}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                minWidth: 42,
                borderRadius: 2,
                backgroundColor: "primary.50",
                color: "primary.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Cloud />
            </Box>

            <Typography
              variant="subtitle1"
              fontWeight={700}
              noWrap
            >
              {service.name}
            </Typography>
          </Stack>

          <Chip
            label={service.status || "UNKNOWN"}
            color={
              isHealthy
                ? "success"
                : "default"
            }
            size="small"
            sx={{
              fontWeight: 700,
              flexShrink: 0,
            }}
          />
        </Stack>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            lineHeight: 1.7,
          }}
        >
          {service.purpose || "No description available."}
        </Typography>
      </CardContent>
    </Card>
  );
}

/* =========================================================
   ARCHITECTURE FLOW
========================================================= */

function ArchitectureFlow({ steps }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: {
          xs: 1,
          md: 2,
        },
        flexWrap: "wrap",
      }}
    >
      {steps.map((step, index) => (
        <Box
          key={step.title}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: {
              xs: 1,
              md: 2,
            },
          }}
        >
          <Card
            elevation={0}
            sx={{
              minWidth: {
                xs: 125,
                md: 150,
              },
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2.5,
              textAlign: "center",
              backgroundColor: "grey.50",
              transition: "all 0.2s ease",

              "&:hover": {
                borderColor: "primary.main",
                backgroundColor: "primary.50",
              },
            }}
          >
            <CardContent
              sx={{
                py: 2,
                px: 2.5,
              }}
            >
              <Box
                sx={{
                  color: "primary.main",
                  mb: 0.75,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                {step.icon}
              </Box>

              <Typography
                variant="body2"
                fontWeight={700}
              >
                {step.title}
              </Typography>
            </CardContent>
          </Card>

          {index < steps.length - 1 && (
            <ArrowForward
              color="action"
              sx={{
                display: {
                  xs: "none",
                  md: "block",
                },
              }}
            />
          )}
        </Box>
      ))}
    </Box>
  );
}

export default AWSStatus;