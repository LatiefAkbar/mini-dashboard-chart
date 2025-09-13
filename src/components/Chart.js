// src/components/Chart.js
import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { salesData } from '../data/salesData';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Chart = () => {
  const data = {
    labels: salesData.map(item => item.day),
    datasets: [
      {
        label: 'Sales',
        data: salesData.map(item => item.sales),
        backgroundColor: salesData.map(item =>
          item.sales === Math.max(...salesData.map(d => d.sales))
            ? 'rgba(255,99,132,0.7)' // highlight penjualan tertinggi
            : 'rgba(75,192,192,0.6)'
        )
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: true },
      title: { display: true, text: 'Dashboard Analitik' },
      tooltip: { enabled: true }
    }
  };

  return <Bar key={Math.random()} data={data} options={options} />;
};

export default Chart;
