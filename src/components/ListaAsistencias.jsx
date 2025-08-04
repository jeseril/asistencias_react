import React from 'react';
import AsistenciaCard from './AsistenciaCard';

export default function ListaAsistencias({ data }) {
  if (!data.length) return <p>No hay asistencias.</p>;
  return (
    <div>
      {data.map(a => (
        <AsistenciaCard key={a.id} asistencia={a} />
      ))}
    </div>
  );
}