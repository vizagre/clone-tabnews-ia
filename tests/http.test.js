import { describe, expect, it } from "vitest";

const baseUrl = "http://127.0.0.1:3000";

describe("production HTTP responses", () => {
  it("serves the home page with status 200 and the construction heading", async () => {
    const response = await fetch(baseUrl);
    const html = await response.text();
    const heading = html.match(/<h1[^>]*>(.*?)<\/h1>/)?.[1];

    expect(response.status).toBe(200);
    expect(heading).toBe("Em construção");
  });

  it("returns 404 for a path that does not exist", async () => {
    const response = await fetch(`${baseUrl}/rota-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
