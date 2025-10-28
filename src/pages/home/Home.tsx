import TopBox from '../../components/topBox/topBox';
import './Home.scss';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

// Chart data
const visitData = [
  { name: 'Sun', visits: 4000 },
  { name: 'Mon', visits: 3000 },
  { name: 'Tue', visits: 2000 },
  { name: 'Wed', visits: 2780 },
  { name: 'Thu', visits: 1890 },
  { name: 'Fri', visits: 2390 },
  { name: 'Sat', visits: 3490 },
];

const revenueData = [
  { name: 'Sun', revenue: 4000, revenue2: 2400, revenue3: 2400 },
  { name: 'Mon', revenue: 3000, revenue2: 1398, revenue3: 2210 },
  { name: 'Tue', revenue: 2000, revenue2: 9800, revenue3: 2290 },
  { name: 'Wed', revenue: 2780, revenue2: 3908, revenue3: 2000 },
  { name: 'Thu', revenue: 1890, revenue2: 4800, revenue3: 2181 },
  { name: 'Fri', revenue: 2390, revenue2: 3800, revenue3: 2500 },
  { name: 'Sat', revenue: 3490, revenue2: 4300, revenue3: 2100 },
];

const profitData = [
  { name: 'Sun', profit: 4000 },
  { name: 'Mon', profit: 3000 },
  { name: 'Tue', profit: 2000 },
  { name: 'Wed', profit: 2780 },
  { name: 'Thu', profit: 1890 },
  { name: 'Fri', profit: 2390 },
  { name: 'Sat', profit: 3490 },
];

const pieData = [
  { name: 'Mobile', value: 400, fill: '#3b82f6' },
  { name: 'Desktop', value: 300, fill: '#10b981' },
  { name: 'Laptop', value: 300, fill: '#f59e0b' },
  { name: 'Tablet', value: 200, fill: '#ef4444' },
];

const Home = () => {
  return (
    <div className="home">
      <div className="mainContent">
        {/* Left Section - Top Deals */}
        <div className="leftSection">
          <TopBox />
          <div className="chartBox">
            <h3>Total Visit</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={visitData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.1)' }}
                  cursor={{ fill: 'rgba(255,255,255,0.1)' }}
                />
                <Bar dataKey="visits" fill="#ff7a45" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Middle Section - Stats */}
        <div className="middleSection">
          {/* Total Users */}
          <div className="statBox">
            <div className="statHeader">
              <span className="title">Total Users</span>
              <span className="icon">👥</span>
            </div>
            <div className="statValue">11.238</div>
            <div className="statFooter">
              <span className="change positive">45%</span>
              <span className="text">this month</span>
              <span className="link">View all</span>
            </div>
            <ResponsiveContainer width="100%" height={80}>
              <LineChart data={visitData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.1)' }}
                  cursor={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="visits" 
                  stroke="#60a5fa" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Total Products */}
          <div className="statBox">
            <div className="statHeader">
              <span className="title">Total Products</span>
              <span className="icon">📦</span>
            </div>
            <div className="statValue">238</div>
            <div className="statFooter">
              <span className="change positive">21%</span>
              <span className="text">this month</span>
              <span className="link">View all</span>
            </div>
            <ResponsiveContainer width="100%" height={80}>
              <LineChart data={visitData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.1)' }}
                  cursor={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="visits" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Total Ratio */}
          <div className="statBox">
            <div className="statHeader">
              <span className="title">Total Ratio</span>
              <span className="icon">📊</span>
            </div>
            <div className="statValue">2.6</div>
            <div className="statFooter">
              <span className="change">12%</span>
              <span className="text">this month</span>
              <span className="link">View all</span>
            </div>
            <ResponsiveContainer width="100%" height={80}>
              <LineChart data={visitData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.1)' }}
                  cursor={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="visits" 
                  stroke="#f59e0b" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Total Revenue */}
          <div className="statBox">
            <div className="statHeader">
              <span className="title">Total Revenue</span>
              <span className="icon">💰</span>
            </div>
            <div className="statValue">$56.432</div>
            <div className="statFooter">
              <span className="change negative">-12%</span>
              <span className="text">this month</span>
              <span className="link">View all</span>
            </div>
            <ResponsiveContainer width="100%" height={80}>
              <LineChart data={visitData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.1)' }}
                  cursor={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="visits" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue Analytics */}
          <div className="analyticsBox">
            <h3>Revenue Analytics</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.1)' }}
                  cursor={{ fill: 'rgba(255,255,255,0.1)' }}
                />
                <Area type="monotone" dataKey="revenue3" stackId="1" stroke="none" fill="#7c3aed" fillOpacity={0.6} />
                <Area type="monotone" dataKey="revenue2" stackId="1" stroke="none" fill="#10b981" fillOpacity={0.6} />
                <Area type="monotone" dataKey="revenue" stackId="1" stroke="none" fill="#fbbf24" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Section - Leads & Profit */}
        <div className="rightSection">
          <div className="leadsBox">
            <h3>Leads by Source</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="profitBox">
            <h3>Profit Earned</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={profitData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.1)' }}
                  cursor={{ fill: 'rgba(255,255,255,0.1)' }}
                />
                <Bar dataKey="profit" fill="#a78bfa" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
