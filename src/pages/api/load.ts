import type { APIRoute } from "astro";
import fs from "node:fs/promises";

export const GET: APIRoute = async () => {
  const file = await fs.readFile("./content/home.json", "utf-8");
  const data = JSON.parse(file);

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
};
