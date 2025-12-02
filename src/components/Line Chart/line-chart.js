import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Registra os componentes necessários do Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Dados e opções de configuração (mantidos fora do componente para clareza)
const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top', // Posição da legenda: 'top', 'bottom', 'left', 'right'
    },
    title: {
      display: false,
      text: 'Gráfico de Linha de Vendas Mensais (React)',
    },
  },
  scales: {
    y: {
      beginAtZero: true
    }
  }
};

const labels = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho'];

const data = {
  labels,
  datasets: [
    {
      label: 'x',
      data: [65, 59, 80, 81, 56, 55, 40],
      borderColor: 'rgb(53, 162, 235)', // Azul
      backgroundColor: 'rgba(53, 162, 235, 0.5)',
    },
    {
      label: 'y',
      data: [28, 48, 40, 19, 86, 27, 90],
      borderColor: 'rgb(255, 99, 132)', // Vermelho
      backgroundColor: 'rgba(255, 99, 132, 0.5)',
    },
  ],
};


// Componente React Principal
export default function LineChartComponent() {
  return (
    <div style={{ width: '50rem', height: '25rem', margin: '20px auto' }}>
      <h2></h2>
      {/* O componente Line recebe as props 'data' e 'options' */}
      <Line data={data} options={options} />
    </div>
  );
}