import { memo } from 'react';

interface BarraBuscaProps {
  value: string;
  onChange: (val: string) => void;
}

export const BarraBusca = memo(function BarraBusca({ value, onChange }: BarraBuscaProps) {
  return (
    <input
      type="text"
      className="campo-busca"
      placeholder="🔍 Buscar por nome..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
});