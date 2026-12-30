import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

import StatCard from '../../features/dashboard/components/StatCard';
import {
  useAdminStats,
  useAdminGrowthChart,
  useAdminPopularJobs,
} from '../../features/admin/hooks/useAdminStats';

function AdminDashboardPage() {
  const { data: stats, isLoading: statsLoading } = useAdminStats();
  const { data: growth, isLoading: growthLoading } = useAdminGrowthChart();
  const { data: popularJobs, isLoading: popularLoading } = useAdminPopularJobs();

  // Format category names for the chart
  const categoryChartData = (popularJobs || []).map((item) => ({
    category: item.jobCategory
      ?.replace(/_/g, ' ')
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase()),
    count: Number(item.count) || 0,
  }));

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink mb-6">
        Admin Dashboard
      </h1>

      {/* Statistics Cards */}
      {statsLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="animate-pulse h-24 bg-border/30 rounded-xl"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Users" value={stats?.totalUser ?? 0} />
          <StatCard label="Total Clients" value={stats?.totalClient ?? 0} accent="teal" />
          <StatCard label="Total Gigs" value={stats?.totalGIG ?? 0} accent="amber" />
          <StatCard label="Total Jobs" value={stats?.totalJob ?? 0} accent="success" />
          <StatCard label="Job Applications" value={stats?.totalJobApplication ?? 0} />
          <StatCard label="Total Contracts" value={stats?.totalContract ?? 0} accent="teal" />
          <StatCard label="Total Reports" value={stats?.totalReport ?? 0} accent="amber" />
        </div>
      )}

      {/* Dashboard Charts */}
      <div className="grid lg:grid-cols-2 gap-6">

        {/* Growth Over Time */}
        <div className="bg-surface border border-border rounded-xl p-5">
          <h2 className="font-body font-semibold text-sm text-ink mb-4">
            Growth Over Time
          </h2>

          {growthLoading ? (
            <div className="animate-pulse h-64 bg-border/30 rounded-lg" />
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={growth || []}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#EDE9F5"
                />

                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11 }}
                />

                <YAxis tick={{ fontSize: 11 }} />

                <Tooltip />

                <Legend wrapperStyle={{ fontSize: 12 }} />

                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#7C3AED"
                  strokeWidth={2}
                />

                <Line
                  type="monotone"
                  dataKey="gigs"
                  stroke="#EC4899"
                  strokeWidth={2}
                />

                <Line
                  type="monotone"
                  dataKey="clients"
                  stroke="#14B8A6"
                  strokeWidth={2}
                />

                <Line
                  type="monotone"
                  dataKey="jobs"
                  stroke="#F59E0B"
                  strokeWidth={2}
                />

                <Line
                  type="monotone"
                  dataKey="applications"
                  stroke="#5B5470"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Popular Categories - Horizontal Bar Chart */}
        <div className="bg-surface border border-border rounded-xl p-5">
          <h2 className="font-body font-semibold text-sm text-ink mb-4">
            Popular Categories
          </h2>

          {popularLoading ? (
            <div className="animate-pulse h-64 bg-border/30 rounded-lg" />
          ) : categoryChartData.length === 0 ? (
            <div className="h-64 flex items-center justify-center">
              <p className="text-sm font-body text-faint">
                No category data available yet.
              </p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart
                data={categoryChartData}
                layout="vertical"
                margin={{
                  top: 5,
                  right: 15,
                  left: 10,
                  bottom: 5,
                }}
              >
                <CartesianGrid
                  horizontal={false}
                  vertical={false}
                />

                <XAxis
                  type="number"
                  hide
                />

                <YAxis
                  type="category"
                  dataKey="category"
                  axisLine={false}
                  tickLine={false}
                  width={135}
                  interval={0}
                  tick={{
                    fontSize: 11,
                    fill: '#6B6578',
                  }}
                />

                <Bar
                  dataKey="count"
                  fill="#8B5CF6"
                  radius={[0, 6, 6, 0]}
                  barSize={20}
                  isAnimationActive={true}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

      </div>
    </div>
  );
}

export default AdminDashboardPage;
