import { useState, useEffect } from 'react';

export function useFetch<T>(url: string) {
  const [dados, setDados] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();
    const { signal } = controller;

    async function executarFetch() {
      setLoading(true);
      setErro(null);

      try {
        const resposta = await fetch(url, { signal });

        if (!resposta.ok) {
          throw new Error(`Erro na requisição: Status ${resposta.status}`);
        }

        const resultado: T = await resposta.json();
        setDados(resultado);
      } catch (error: any) {
        if (error.name === 'AbortError') {
          return;
        }
        setErro(error.message || 'Ocorreu um erro inesperado.');
        setDados(null);
      } finally {
        setLoading(false);
      }
    }

    executarFetch();

    return () => {
      controller.abort();
    };
  }, [url]);

  return { dados, loading, erro };
}