import Celebration from "./celebration";

export const dynamic = "force-dynamic";

async function getPublishedContentTotal() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new",
      { cache: "no-store", signal: AbortSignal.timeout(10000) },
    );

    if (!response.ok) {
      throw new Error(`TabNews respondeu com status ${response.status}`);
    }

    const total = response.headers.get("x-pagination-total-rows");
    if (total === null || !/^\d+$/.test(total) || !Number.isSafeInteger(Number(total))) {
      throw new Error("A API do TabNews não retornou um total válido");
    }

    return Number(total);
  } catch (error) {
    console.error("Não foi possível consultar o total de publicações:", error);
    return null;
  }
}

export default async function Home() {
  const total = await getPublishedContentTotal();

  return (
    <main>
      <Celebration />
      <section className="card">
        <p className="eyebrow">TabNews</p>
        <h1>Em construção</h1>
        <p className="description">
          Estamos reconstruindo o portal, em breve você poderá novamente consumir
          conteúdos relevantes da área de Tecnologina
        </p>
        <div className="statistics">
          {total === null ? (
            <p>Não foi possível consultar o total de conteúdos publicados agora.</p>
          ) : (
            <p>
              <strong>{total.toLocaleString("pt-BR")}</strong>
              <span>conteúdos publicados no TabNews</span>
            </p>
          )}
        </div>
        <a href="https://www.tabnews.com.br/">Acessar o TabNews oficial</a>
      </section>
    </main>
  );
}