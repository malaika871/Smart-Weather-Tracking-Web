import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const WeatherChart = ({ forecast }) => {
  if (!forecast || forecast.length === 0) return null;

  const labels = forecast.map(day => day.day);
  const highTemps = forecast.map(day => Math.round(day.temp_max));
  const lowTemps = forecast.map(day => Math.round(day.temp_min));

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: '7-Day Temperature Forecast' },
    },
  };

  const data = {
    labels,
    datasets: [
      {
        label: 'High Temperature (°C)',
        data: highTemps,
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Low Temperature (°C)',
        data: lowTemps,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="glass-card p-6">
      <div style={{ height: '300px' }}>
        <Line options={options} data={data} />
      </div>
    </div>
  );
};

export default WeatherChart;