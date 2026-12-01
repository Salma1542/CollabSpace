import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function ProjectChart({ data }) {
  return (
    <div className="project-chart">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />
          <YAxis allowDecimals={false} />

          <Tooltip />
          <Legend />

          <Bar
            dataKey="created_tasks"
            name="Created Tasks"
            fill="#8b5cf6"
            radius={[4, 4, 0, 0]}
          />

          <Bar
            dataKey="completed_tasks"
            name="Completed Tasks"
            fill="#22c55e"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}