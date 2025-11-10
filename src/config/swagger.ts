// src/config/swagger.ts
import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Currency Converter API",
      version: "1.0.0",
      description: "API documentation for the Currency Converter backend built with Express + TypeScript",
    },
    servers: [
      {
        url: "https://currencyconvert-api.onrender.com", // change if deployed
      },
    ],
  },
  apis: ["./src/routes/*.ts"], // path to your route files
};

export const swaggerSpec = swaggerJsdoc(options);
