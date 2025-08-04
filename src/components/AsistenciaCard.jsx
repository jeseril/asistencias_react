import React from 'react';
import styles from '../styles/AsistenciaCard.module.css';

const estadoColor = {
  finalizado: 'green',
  en_proceso: 'orange',
  solicitado: 'gray',
};

export default function AsistenciaCard({ asistencia }) {
  const { cliente, tipo, fecha, estado, ubicacion } = asistencia;
  const date = new Date(fecha).toLocaleString();

  return (
    <div className={styles.card}>
      <span
        className={styles.dot}
        style={{ backgroundColor: estadoColor[estado] }}
      />
      <div className={styles.info}>
        <h3>{cliente}</h3>
        <p><strong>Tipo:</strong> {tipo}</p>
        <p><strong>Fecha:</strong> {date}</p>
        <p><strong>Ubicación:</strong> {ubicacion}</p>
      </div>
    </div>
  );
}