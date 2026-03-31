export const CONFIG = {
  EXCHANGE: "MARGINFI_V3_SOLANA" as const,
  SOURCE: "marginfi-v3-solana" as const,
  TYPE: "DEX" as const,
  CHAIN: "solana" as const,
  PORT: parseInt(process.env.PORT || "10002", 10),
  SERVICE_NAME: "GENESIS-INGESTOR-MARGINFI-V3-SOLANA",
  API_URL: "https://api.marginfi.com/v1/markets",
  TICKER_URL: "",
  INGESTION_GATE_URL: process.env.INGESTION_GATE_URL || "http://genesis-ingestion-gate:8700/ingest",
  FETCH_TIMEOUT_MS: parseInt(process.env.FETCH_TIMEOUT_MS || "10000", 10),
  VERSION: "2.0.0-sf",
};
