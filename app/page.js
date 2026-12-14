import { Suspense } from "react";
import Celebration from "./celebration";

async function getPublishedContentTotal() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new",
      {
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!response.ok) {
      throw new Error(`TabNews respondeu com status ${response.status}`);
    }

    const total = response.headers.get("x-pagination-total-rows");
    if (
      total === null ||
      !/^\d+$/.test(total) ||
      !Number.isSafeInteger(Number(total))
    ) {
      throw new Error("A API do TabNews não retornou um total válido");
    }

    return Number(total);
  } catch (error) {
    console.error("Não foi possível consultar o total de publicações:", error);
    return null;
  }
}

async function PublishedContentTotal() {
  const total = await getPublishedContentTotal();

  if (total === null) {
    return (
      <p>Não foi possível consultar o total de conteúdos publicados agora.</p>
    );
  }

  return (
    <p>
      <strong>{total.toLocaleString("pt-BR")}</strong>
      <span>conteúdos publicados no TabNews</span>
    </p>
  );
}

export default function Home() {
  return (
    <main>
      <Celebration />
      <section className="card">
        <p className="eyebrow">TabNews</p>
        <h1>Home indisponível</h1>
        <p className="description">
          Estamos reconstruindo o portal, em breve você poderá novamente
          consumir conteúdos relevantes da área de tecnologia
        </p>
        <div className="statistics" aria-live="polite">
          <Suspense fallback={<p>Consultando conteúdos publicados…</p>}>
            <PublishedContentTotal />
          </Suspense>
        </div>
        <a href="https://www.tabnews.com.br/">Acessar o TabNews oficial</a>
      </section>
    </main>
  );
}
