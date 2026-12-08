import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  ArrowBack,
  ArrowForward,
  CheckCircle,
  DescriptionOutlined,
  Person,
  SendOutlined,
  SwapHoriz,
  TokenOutlined,
} from "@mui/icons-material";

function TransferAsset() {
  const { id } = useParams();

  const [form, setForm] = useState({
    assetId: id || "",
    currentOwner: "",
    newOwner: "",
    reason: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const transferId = `TR-${Date.now()}`;

      const response = await api.post("/transfers", {
        id: transferId,
        assetId: form.assetId,
        currentOwner: form.currentOwner,
        newOwner: form.newOwner,
        reason: form.reason,
      });

      setSuccess(
        `Transfer request ${response.data.transfer.id} created successfully.`
      );

      setForm({
        assetId: id || "",
        currentOwner: "",
        newOwner: "",
        reason: "",
      });
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to create transfer request"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        maxWidth: 1200,
        mx: "auto",
        p: {
          xs: 2,
          md: 4,
        },
      }}
    >
      {/* PAGE HEADER */}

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
        mb={4}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: "#0f172a",
              letterSpacing: "-0.5px",
            }}
          >
            Transfer Asset
          </Typography>

          <Typography
            sx={{
              mt: 0.7,
              color: "#64748b",
              fontSize: 15,
            }}
          >
            Request ownership transfer for an existing asset
          </Typography>
        </Box>

        <Button
          component={Link}
          to="/assets"
          variant="outlined"
          startIcon={<ArrowBack />}
          sx={{
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 2,
            px: 2,
            borderColor: "#cbd5e1",
            color: "#334155",

            "&:hover": {
              borderColor: "#2563eb",
              color: "#2563eb",
              background: "#eff6ff",
            },
          }}
        >
          Back to Assets
        </Button>
      </Stack>

      {/* SUCCESS / ERROR */}

      {success && (
        <Alert
          severity="success"
          icon={<CheckCircle />}
          sx={{
            mb: 3,
            borderRadius: 2,
          }}
        >
          {success}
        </Alert>
      )}

      {error && (
        <Alert
          severity="error"
          sx={{
            mb: 3,
            borderRadius: 2,
          }}
        >
          {error}
        </Alert>
      )}

      {/* TRANSFER FORM */}

      <Card
        elevation={0}
        sx={{
          border: "1px solid #e2e8f0",
          borderRadius: 3,
          boxShadow: "0 8px 30px rgba(15,23,42,0.06)",
          mb: 3,
        }}
      >
        <CardContent
          sx={{
            p: {
              xs: 2.5,
              md: 4,
            },
          }}
        >
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            mb={1}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#2563eb",
                background: "#eff6ff",
              }}
            >
              <SwapHoriz sx={{ fontSize: 28 }} />
            </Box>

            <Box>
              <Typography
                variant="h6"
                fontWeight={800}
                color="#0f172a"
              >
                Ownership Transfer
              </Typography>

              <Typography
                variant="body2"
                color="#64748b"
              >
                Enter the details required to initiate a transfer.
              </Typography>
            </Box>
          </Stack>

          <Divider sx={{ my: 3 }} />

          <Box
            component="form"
            onSubmit={handleSubmit}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "repeat(2, 1fr)",
                },
                gap: 2.5,
              }}
            >
              {/* Asset ID */}

              <TextField
                fullWidth
                label="Asset ID"
                name="assetId"
                value={form.assetId}
                onChange={handleChange}
                placeholder="A1001"
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <TokenOutlined
                        sx={{ color: "#64748b" }}
                      />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                  },
                }}
              />

              {/* Current Owner */}

              <TextField
                fullWidth
                label="Current Owner"
                name="currentOwner"
                value={form.currentOwner}
                onChange={handleChange}
                placeholder="Company A"
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person
                        sx={{ color: "#64748b" }}
                      />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                  },
                }}
              />

              {/* New Owner */}

              <TextField
                fullWidth
                label="New Owner"
                name="newOwner"
                value={form.newOwner}
                onChange={handleChange}
                placeholder="Company B"
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person
                        sx={{ color: "#64748b" }}
                      />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                  },
                }}
              />

              {/* Transfer Reason */}

              <TextField
                fullWidth
                multiline
                minRows={4}
                label="Transfer Reason"
                name="reason"
                value={form.reason}
                onChange={handleChange}
                placeholder="Enter reason for transfer"
                sx={{
                  gridColumn: {
                    xs: "auto",
                    md: "1 / -1",
                  },

                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment
                      position="start"
                      sx={{
                        alignSelf: "flex-start",
                        mt: 1.5,
                      }}
                    >
                      <DescriptionOutlined
                        sx={{ color: "#64748b" }}
                      />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            {/* Submit */}

            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              justifyContent="flex-end"
              mt={3}
            >
              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                startIcon={<SendOutlined />}
                sx={{
                  minWidth: 220,
                  height: 48,
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 750,
                  fontSize: 14,

                  background:
                    "linear-gradient(135deg,#2563eb,#1d4ed8)",

                  boxShadow:
                    "0 8px 20px rgba(37,99,235,0.25)",

                  "&:hover": {
                    background:
                      "linear-gradient(135deg,#1d4ed8,#1e40af)",
                    boxShadow:
                      "0 10px 25px rgba(37,99,235,0.30)",
                  },
                }}
              >
                {loading
                  ? "Submitting..."
                  : "Submit Transfer Request"}
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>

      {/* TRANSFER FLOW */}

      <Card
        elevation={0}
        sx={{
          border: "1px solid #e2e8f0",
          borderRadius: 3,
          boxShadow:
            "0 8px 30px rgba(15,23,42,0.05)",
        }}
      >
        <CardContent
          sx={{
            p: {
              xs: 2.5,
              md: 4,
            },
          }}
        >
          <Typography
            variant="h6"
            fontWeight={800}
            color="#0f172a"
          >
            Transfer Flow
          </Typography>

          <Typography
            variant="body2"
            color="#64748b"
            sx={{
              mt: 0.5,
              mb: 3,
            }}
          >
            How an asset transfer request moves through AssetChain.
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 1.5,
            }}
          >
            <FlowStep
              number="01"
              title="User Request"
            />

            <Arrow />

            <FlowStep
              number="02"
              title="Backend API"
            />

            <Arrow />

            <FlowStep
              number="03"
              title="RBAC"
            />

            <Arrow />

            <FlowStep
              number="04"
              title="Approval"
            />

            <Arrow />

            <FlowStep
              number="05"
              title="Fabric"
            />
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

function FlowStep({ number, title }) {
  return (
    <Box
      sx={{
        minWidth: 130,
        p: 2,
        borderRadius: 2.5,
        border: "1px solid #dbe3ec",
        background:
          "linear-gradient(135deg,#f8fafc,#ffffff)",
        textAlign: "center",
        boxShadow:
          "0 3px 10px rgba(15,23,42,0.04)",
      }}
    >
      <Typography
        sx={{
          color: "#2563eb",
          fontSize: 12,
          fontWeight: 800,
          mb: 0.5,
        }}
      >
        {number}
      </Typography>

      <Typography
        sx={{
          color: "#1e293b",
          fontWeight: 750,
          fontSize: 14,
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}

function Arrow() {
  return (
    <ArrowForward
      sx={{
        color: "#2563eb",
        display: {
          xs: "none",
          sm: "block",
        },
      }}
    />
  );
}

export default TransferAsset;