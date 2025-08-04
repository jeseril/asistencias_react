import React from 'react';

export default function FiltroPanel({
  tipos,
  filtros,
  onTipoChange,
  onEstadosChange,
  onSearchChange,
  onSortChange,
}) {
  return (
    <div className="filtros">
      <label>
        Tipo:
        <select value={filtros.tipo} onChange={e => onTipoChange(e.target.value)}>
          <option value="">Todos</option>
          {tipos.map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </label>

      {['finalizado','en_proceso','solicitado'].map(e => (
        <label key={e}>
          <input
            type="checkbox"
            checked={filtros.estados.includes(e)}
            onChange={() => onEstadosChange(e)}
          />
          {e}
        </label>
      ))}

      <input
        type="text"
        placeholder="Buscar cliente o ubicación"
        value={filtros.search}
        onChange={e => onSearchChange(e.target.value)}
      />

      <button onClick={() => onSortChange('asc')}>Fecha ↑</button>
      <button onClick={() => onSortChange('desc')}>Fecha ↓</button>
    </div>
  );
}
