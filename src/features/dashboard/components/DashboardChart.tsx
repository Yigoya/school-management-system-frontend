import { FC } from 'react';
import { Bar, Line, Pie, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import DashboardCard from './DashboardCard';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string | string[];
    borderColor?: string | string[];
    borderWidth?: number;
    tension?: number;
  }[];
}

interface DashboardChartProps {
  type: 'bar' | 'line' | 'pie' | 'doughnut';
  data: ChartData;
  title?: string;
  height?: number;
  options?: Record<string, any>;
  className?: string;
  headerRight?: React.ReactNode;
  loading?: boolean;
}

const DashboardChart: FC<DashboardChartProps> = ({
  type,
  data,
  title,
  height = 300,
  options = {},
  className = '',
  headerRight,
  loading = false,
}) => {
  const defaultOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false,
      },
    },
  };

  const mergedOptions = { ...defaultOptions, ...options };

  // Return loading state if data is loading
  if (loading) {
    return (
      <DashboardCard title={title} className={className} headerRight={headerRight}>
        <div className="flex justify-center items-center" style={{ height: `${height}px` }}>
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-700"></div>
        </div>
      </DashboardCard>
    );
  }

  return (
    <DashboardCard title={title} className={className} headerRight={headerRight}>
      <div style={{ height: `${height}px` }}>
        {type === 'bar' && <Bar data={data} options={mergedOptions} />}
        {type === 'line' && <Line data={data} options={mergedOptions} />}
        {type === 'pie' && <Pie data={data} options={mergedOptions} />}
        {type === 'doughnut' && <Doughnut data={data} options={mergedOptions} />}
      </div>
    </DashboardCard>
  );
};

export default DashboardChart; 