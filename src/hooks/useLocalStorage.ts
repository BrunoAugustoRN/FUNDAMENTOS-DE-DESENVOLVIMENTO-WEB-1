import { useState, useEffect } from 'react';

export function useLocalStorage<T>(chave: string, valorInicial: T) {

  const [valor, setValor] = useState<T>(() => {
    try {
      const itemSalvo = localStorage.getItem(chave);

      return itemSalvo ? JSON.parse(itemSalvo) : valorInicial;
    } catch (error) {
      console.error(`Erro ao ler chave "${chave}" do localStorage:`, error);
      return valorInicial;
    }
  });

  const setValorEPersistir = (proximoValor: T | ((prev: T) => T)) => {
    try {
      const valorParaSalvar = proximoValor instanceof Function ? proximoValor(valor) : proximoValor;
      

      setValor(valorParaSalvar);
      

      localStorage.setItem(chave, JSON.stringify(valorParaSalvar));
    } catch (error) {
      console.error(`Erro ao salvar chave "${chave}" no localStorage:`, error);
    }
  };

  return [valor, setValorEPersistir] as const;
}