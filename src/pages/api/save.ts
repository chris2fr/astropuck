import type { APIRoute } from "astro";
import fs from "node:fs/promises";

export const POST: APIRoute = async ({ request }) => {
  const data = await request.json();

  await fs.writeFile(
    "./content/home.json",
    JSON.stringify(data, null, 2)
  );

  return new Response(
    JSON.stringify({
      success: true,
    }),
    {
      status: 200,
    }
  );
};