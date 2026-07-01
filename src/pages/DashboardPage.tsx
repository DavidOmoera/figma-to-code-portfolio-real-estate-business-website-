import { FC, useState } from "react";
import { Link } from "react-router-dom";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line
} from 'recharts';
import { 
  Home, LayoutDashboard, Settings, Users, Building, 
  Search, Bell, Menu, X, Filter 
} from "lucide-react";
import styles from "./DashboardPage.module.css";

const revenueData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 2780 },
  { name: 'May', value: 6890 },
  { name: 'Jun', value: 8390 },
];

const trafficData = [
  { name: 'Mon', visits: 2400 },
  { name: 'Tue', visits: 1398 },
  { name: 'Wed', visits: 9800 },
  { name: 'Thu', visits: 3908 },
  { name: 'Fri', visits: 4800 },
  { name: 'Sat', visits: 3800 },
  { name: 'Sun', visits: 4300 },
];

const DashboardPage: FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isFilterModalOpen, setFilterModalOpen] = useState(false);

  return (
    <div className={styles.dashboardContainer}>
      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${isSidebarOpen ? '' : styles.sidebarClosed}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logo}>
            <img src={`${import.meta.env.BASE_URL}Symbol.svg`} alt="Estatein" className={styles.logoIcon} />
            {isSidebarOpen && <span className={styles.logoText}>Estatein</span>}
          </div>
          <button className={styles.menuBtn} onClick={() => setSidebarOpen(!isSidebarOpen)}>
            <Menu size={20} />
          </button>
        </div>
        
        <nav className={styles.navLinks}>
          <Link to="/dashboard" className={`${styles.navItem} ${styles.active}`}>
            <LayoutDashboard size={20} />
            {isSidebarOpen && <span>Overview</span>}
          </Link>
          <Link to="/" className={styles.navItem}>
            <Home size={20} />
            {isSidebarOpen && <span>Home Page</span>}
          </Link>
          <Link to="#" className={styles.navItem}>
            <Building size={20} />
            {isSidebarOpen && <span>Properties</span>}
          </Link>
          <Link to="#" className={styles.navItem}>
            <Users size={20} />
            {isSidebarOpen && <span>Agents</span>}
          </Link>
          <Link to="#" className={styles.navItem}>
            <Settings size={20} />
            {isSidebarOpen && <span>Settings</span>}
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className={styles.mainContent}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.pageTitle}>Dashboard Overview</h1>
            <p className={styles.pageSubtitle}>Welcome back, here's what's happening today.</p>
          </div>
          <div className={styles.headerActions}>
            <button className={styles.iconBtn} onClick={() => setFilterModalOpen(true)}>
              <Filter size={20} />
            </button>
            <div className={styles.searchBar}>
              <Search size={18} className={styles.searchIcon} />
              <input type="text" placeholder="Search properties..." />
            </div>
            <button className={styles.iconBtn}>
              <Bell size={20} />
            </button>
            <img src={`${import.meta.env.BASE_URL}Profile1@2x.png`} alt="Profile" className={styles.profilePic} />
          </div>
        </header>

        {/* Stat Cards */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <span className={styles.statTitle}>Total Revenue</span>
              <span className={styles.statTrend}>+12.5%</span>
            </div>
            <div className={styles.statValue}>$1,204,500</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <span className={styles.statTitle}>Active Listings</span>
              <span className={styles.statTrend}>+4.2%</span>
            </div>
            <div className={styles.statValue}>342</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <span className={styles.statTitle}>Total Views</span>
              <span className={styles.statTrend}>+18.1%</span>
            </div>
            <div className={styles.statValue}>45,231</div>
          </div>
        </div>

        {/* Charts Area */}
        <div className={styles.chartsGrid}>
          <div className={styles.chartContainer}>
            <h2 className={styles.chartTitle}>Revenue Overview</h2>
            <div className={styles.chartWrapper}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="name" stroke="#999" />
                  <YAxis stroke="#999" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey="value" fill="#703bf7" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className={styles.chartContainer}>
            <h2 className={styles.chartTitle}>Traffic Analytics</h2>
            <div className={styles.chartWrapper}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="name" stroke="#999" />
                  <YAxis stroke="#999" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Line type="monotone" dataKey="visits" stroke="#ff884d" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </main>

      {/* Interactive Modal / Slide-out Drawer */}
      <div className={`${styles.drawerOverlay} ${isFilterModalOpen ? styles.open : ''}`} onClick={() => setFilterModalOpen(false)}>
        <div className={`${styles.drawer} ${isFilterModalOpen ? styles.open : ''}`} onClick={(e) => e.stopPropagation()}>
          <div className={styles.drawerHeader}>
            <h2>Advanced Filters</h2>
            <button className={styles.closeBtn} onClick={() => setFilterModalOpen(false)}>
              <X size={24} />
            </button>
          </div>
          <div className={styles.drawerBody}>
            <div className={styles.filterGroup}>
              <label>Property Type</label>
              <select className={styles.select}>
                <option>All Types</option>
                <option>Residential</option>
                <option>Commercial</option>
                <option>Luxury Villas</option>
              </select>
            </div>
            <div className={styles.filterGroup}>
              <label>Price Range</label>
              <div className={styles.priceInputs}>
                <input type="number" placeholder="Min Price" />
                <span>-</span>
                <input type="number" placeholder="Max Price" />
              </div>
            </div>
            <div className={styles.filterGroup}>
              <label>Bedrooms</label>
              <div className={styles.pillGroup}>
                <button className={styles.pill}>Any</button>
                <button className={styles.pill}>1+</button>
                <button className={`${styles.pill} ${styles.activePill}`}>2+</button>
                <button className={styles.pill}>3+</button>
                <button className={styles.pill}>4+</button>
              </div>
            </div>
            <div className={styles.filterGroup}>
              <label>Amenities</label>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" /> Swimming Pool
              </label>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" /> Gym Access
              </label>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" /> Smart Home Tech
              </label>
            </div>
          </div>
          <div className={styles.drawerFooter}>
            <button className={styles.btnSecondary} onClick={() => setFilterModalOpen(false)}>Clear All</button>
            <button className={styles.btnPrimary} onClick={() => setFilterModalOpen(false)}>Apply Filters</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
