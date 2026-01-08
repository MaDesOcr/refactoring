import "dotenv/config";
import { createApp } from "./app.js";
import { prisma } from "./prisma.js";

const port = process.env.PORT || 3000;
const app = createApp();

async function main() {
  // vérifie la connexion DB au démarrage
  await prisma.$connect();

  app.listen(port, () => {
    console.log(`API running on http://localhost:${port}`);
  });
}

main().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
