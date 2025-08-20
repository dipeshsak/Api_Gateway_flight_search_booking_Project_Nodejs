const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

// Service 1 → running on port 3000
app.use(
  "/flight-search",
  createProxyMiddleware({
    target: "http://localhost:3000",
    changeOrigin: true,
    pathRewrite: { "^/flight-search": "" }, // remove /service1 prefix
  })
);

// Service 2 → running on port 4000
app.use(
  "/flight-booking",
  createProxyMiddleware({
    target: "http://localhost:4000",
    changeOrigin: true,
    pathRewrite: { "^/flight-booking": "" }, // remove /service2 prefix
  })
);

// Gateway runs on port 5000
app.listen(5000, () => {
  console.log("API Gateway running at http://localhost:5000");
});
