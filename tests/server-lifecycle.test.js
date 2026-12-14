import { expect, inject, it } from "vitest";
import { setup } from "./server.setup.mjs";

it("uses a separate port and stops the server during teardown", async () => {
  let baseUrl;
  const shutdown = await setup({
    provide(key, value) {
      if (key === "baseUrl") baseUrl = value;
    },
  });

  try {
    expect(baseUrl).not.toBe(inject("baseUrl"));
    expect((await fetch(baseUrl)).status).toBe(200);
  } finally {
    await shutdown();
  }

  await expect(fetch(baseUrl)).rejects.toThrow();
});
