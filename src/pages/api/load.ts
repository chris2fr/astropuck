import type { APIRoute } from "astro";
import fs from "node:fs/promises";

export const GET: APIRoute = async () => {
  try {
    const file = await fs.readFile("./content/home.json", "utf-8");
    const data = JSON.parse(file);

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return new Response(JSON.stringify({}), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
        },
      });
    }

    return new Response(JSON.stringify({ error: "Failed to load data" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
};
