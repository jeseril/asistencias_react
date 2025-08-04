import React, { useState, useEffect } from 'react';
import mockData from './data/mockData.json';
import FiltroPanel from './components/FiltroPanel';
import ListaAsistencias from './components/ListaAsistencias';
import styles from './styles/App.module.css';

export default function App() {
  // 1. Estado de datos y filtros
  const [data, setData] = useState([]);
  const [filtros, setFiltros] = useState({
    tipo: '',
    estados: ['finalizado','en_proceso','solicitado'],
    search: '',
    sort: 'asc'
  });

  // 2. Carga los datos una vez
  useEffect(() => {
    setData(mockData);
  }, []);

  // 3. Función simple para filtrar + ordenar
  const getFilteredData = () => {
    let resultado = data;

    // Filtrar por tipo
    if (filtros.tipo) {
      resultado = resultado.filter(item => item.tipo === filtros.tipo);
    }

    // Filtrar por estados
    resultado = resultado.filter(item => filtros.estados.includes(item.estado));

    // Búsqueda por cliente o ubicación
    if (filtros.search) {
      const texto = filtros.search.toLowerCase();
      resultado = resultado.filter(item =>
        item.cliente.toLowerCase().includes(texto) ||
        item.ubicacion.toLowerCase().includes(texto)
      );
    }

    // Ordenar por fecha
    resultado.sort((a, b) => {
      const da = new Date(a.fecha), db = new Date(b.fecha);
      return filtros.sort === 'asc' ? da - db : db - da;
    });

    return resultado;
  };

  // 4. Handlers directos para cada filtro
  const handleTipoChange = tipo => {
    setFiltros(f => ({ ...f, tipo }));
  };

  const handleEstadoToggle = estado => {
    setFiltros(f => {
      const estados = f.estados.includes(estado)
        ? f.estados.filter(e => e !== estado)
        : [...f.estados, estado];
      return { ...f, estados };
    });
  };

  const handleSearchChange = e => {
    setFiltros(f => ({ ...f, search: e.target.value }));
  };

  const handleSortChange = sort => {
    setFiltros(f => ({ ...f, sort }));
  };

  // 5. Datos filtrados al momento de renderizar
  const filteredData = getFilteredData();

  return (
    <div className={styles.app}>
      <h1>Lista de Asistencias</h1>

      <FiltroPanel
        tipos={[...new Set(data.map(d => d.tipo))]}  // lista de tipos sin duplicados
        filtros={filtros}
        onTipoChange={handleTipoChange}
        onEstadosChange={handleEstadoToggle}
        onSearchChange={handleSearchChange}
        onSortChange={handleSortChange}
      />

      <ListaAsistencias data={filteredData} />
    </div>
  );
}
