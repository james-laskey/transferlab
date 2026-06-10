import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Map, 
  Layers, 
  Activity, 
  CheckSquare, 
  FileText, 
  Users, 
  FolderOpen, 
  TrendingUp,
  Flame, 
  Star, 
  PieChart, 
  BookOpen, 
  ChevronRight,
  ExternalLink,
  Milestone
} from 'lucide-react';
// import './App.css';

const App = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');

  // Sidebar Menu Configuration
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'My Journey', icon: <Map size={18} /> },
    { name: 'Modules', icon: <Layers size={18} /> },
    { name: 'Activities', icon: <Activity size={18} /> },
    { name: 'Checklists', icon: <CheckSquare size={18} /> },
    { name: 'Summary Sheets', icon: <FileText size={18} />, badge: 'NEW' },
    { name: 'Mentor Network', icon: <Users size={18} /> },
    { name: 'Resources', icon: <FolderOpen size={18} /> },
    { name: 'Progress', icon: <TrendingUp size={18} /> },
  ];

  // Map Nodes (Islands) setup based on image references
  const journeyNodes = [
    { id: 1, title: 'The CC Blueprint', subtitle: 'Know before you go.', progress: '11/12', active: true, gridPos: 'node-one' },
    { id: 2, title: 'What Makes Students Competitive', subtitle: 'Build your strengths.', progress: '7/12', active: true, gridPos: 'node-two' },
    { id: 3, title: 'The Transfer Application', subtitle: 'Navigate the process.', progress: '1/12', active: false, gridPos: 'node-three' },
    { id: 4, title: 'Be the CEO of Your Future', subtitle: 'Design your path.', progress: '0/8', active: false, gridPos: 'node-four' },
    { id: 5, title: 'After Transfer', subtitle: 'Thrive & give back.', progress: '0/10', active: false, gridPos: 'node-five' },
  ];

  return (
    <div className="app-container">
      
      {/* 1. LEFT SIDEBAR */}
      <aside className="sidebar">
        <div className="logo-section">
          <div className="logo-icon">🧪</div>
          <div className="logo-text">
            <h2>TRANSFERLAB</h2>
            <p>Plan. Prepare. Transfer. Thrive.</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button 
              key={item.name} 
              className={`nav-item ${activeTab === item.name ? 'active' : ''}`}
              onClick={() => setActiveTab(item.name)}
            >
              <span className="icon-wrapper">{item.icon}</span>
              <span className="nav-label">{item.name}</span>
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer-card">
          <h4>Keep Going!</h4>
          <p>Small steps everyday lead to major transfer success tomorrow.</p>
          <div className="sprout-icon">🌱</div>
        </div>
      </aside>

      {/* 2. MAIN HUB CONTENT CONTAINER */}
      <div className="main-content">
        
        {/* TOP STATUS HEADER BAR */}
        <header className="top-header">
          <div className="welcome-message">
            <h1>Welcome back, Zayna! 🌿</h1>
            <p>Every step you take today brings you closer to your future.</p>
          </div>

          <div className="stats-container">
            <div className="stat-pill">
              <Flame size={16} className="text-orange" />
              <div>
                <span className="stat-value">12</span>
                <span className="stat-label">Day Streak</span>
              </div>
            </div>
            <div className="stat-pill">
              <Star size={16} className="text-gold" />
              <div>
                <span className="stat-value">450</span>
                <span className="stat-label">Total Points</span>
              </div>
            </div>
            <div className="stat-pill">
              <PieChart size={16} className="text-blue" />
              <div>
                <span className="stat-value">72%</span>
                <span className="stat-label">Transfer Readiness</span>
              </div>
            </div>
            <div className="user-profile">
              <div className="profile-avatar">👤</div>
              <div className="profile-info">
                <span className="profile-name">Level 7</span>
                <span className="profile-title">Prospect</span>
              </div>
            </div>
          </div>
        </header>

        {/* OVERALL SUB-STATS SUMMARY LINE */}
        <section className="progress-overview-row">
          <div className="mini-progress">
            <span className="title">Lessons Completed</span>
            <span className="count">23 / 34</span>
            <div className="progress-bar-bg"><div className="progress-bar-fill" style={{width: '67%'}}></div></div>
          </div>
          <div className="mini-progress">
            <span className="title">Activities Completed</span>
            <span className="count">8 / 15</span>
            <div className="progress-bar-bg"><div className="progress-bar-fill" style={{width: '53%'}}></div></div>
          </div>
          <div className="mini-progress">
            <span className="title">Checklists Completed</span>
            <span className="count">5 / 12</span>
            <div className="progress-bar-bg"><div className="progress-bar-fill" style={{width: '41%'}}></div></div>
          </div>
          <div className="mini-progress">
            <span className="title">Summary Sheets Viewed</span>
            <span className="count">14 / 32</span>
            <div className="progress-bar-bg"><div className="progress-bar-fill" style={{width: '43%'}}></div></div>
          </div>
          <div className="mini-progress">
            <span className="title">Applications Ready</span>
            <span className="count">1 / 3</span>
            <div className="progress-bar-bg"><div className="progress-bar-fill" style={{width: '33%'}}></div></div>
          </div>
        </section>

        {/* GAMIFIED JOURNEY MAP GRID SYSTEM */}
        <section className="journey-map-wrapper">
          <h3 className="section-title">Your Transfer Journey</h3>
          
          <div className="map-grid">
            {journeyNodes.map((node) => (
              <div key={node.id} className={`map-node-card ${node.gridPos} ${node.active ? 'active' : 'locked'}`}>
                <div className="node-number">{node.id}</div>
                <div className="node-content">
                  <h4>{node.title}</h4>
                  <p>{node.subtitle}</p>
                  <span className="node-progress-badge">{node.progress} Lessons</span>
                </div>
              </div>
            ))}

            {/* Dotted Connection SVG Vectors simulated dynamically over layout wrapper background */}
            <div className="map-path-overlay"></div>
          </div>
        </section>

        {/* FOOTER METRICS ROW */}
        <footer className="dashboard-subfooter">
          <div className="footer-widget weekly-streak">
            <h5>Weekly Streak</h5>
            <div className="days-row">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
                <div key={idx} className={`day-dot ${idx < 4 ? 'filled' : ''}`}>{day}</div>
              ))}
            </div>
          </div>

          <div className="footer-widget recent-activity">
            <h5>Recent Activity</h5>
            <ul>
              <li><span>⏱️ Completed: Time Management Strategy</span> <small>4h ago</small></li>
              <li><span>✅ Finished Checklist: Build Course List</span> <small>12h ago</small></li>
            </ul>
          </div>

          <div className="footer-widget advice-box">
            <h5>Tips from Mentors</h5>
            <p>"Focus on progress, not perfection." — Zayna F. (Level 7)</p>
          </div>

          <div className="footer-widget xp-tracker">
            <h5>XP Progress</h5>
            <div className="xp-bar-container">
              <div className="xp-bar" style={{width: '82%'}}></div>
            </div>
            <small>1,232 XP to Level 8</small>
          </div>
        </footer>
      </div>

      {/* 3. RIGHT SIDEBAR BAR CONTROLS */}
      <aside className="right-sidebar">
        {/* Next Up Lesson Card */}
        <div className="control-card info-card cream-card">
          <span className="context-label">Next up:</span>
          <h4>What is ASSIST.org? (Part 1 of 2)</h4>
          <p className="description-text">Learn how to cross-reference your community college courses with your target universities accurately.</p>
          <button className="btn-primary-green">Continue Lesson</button>
        </div>

        {/* Upcoming Milestones */}
        <div className="control-card listing-card dark-blue-card">
          <div className="card-header">
            <h4>Upcoming Milestones</h4>
            <Milestone size={16} className="text-blue" />
          </div>
          <div className="milestone-item">
            <p className="m-title">Finish Module 2</p>
            <p className="m-desc">Select 3 potential transfer target universities.</p>
            <div className="m-progress-bar"><div style={{width: '70%'}}></div></div>
            <small>7 / 10 Tasks</small>
          </div>
        </div>

        {/* Summary Sheets Directory */}
        <div className="control-card listings-card transparent-card">
          <div className="card-header">
            <h4>Summary Sheets</h4>
            <span className="action-link">View All</span>
          </div>
          <ul className="clean-list">
            <li>UC Transfer Timeline <ChevronRight size={14} /></li>
            <li>CSU Transfer Timeline <ChevronRight size={14} /></li>
            <li>Transfer GPA Guide <ChevronRight size={14} /></li>
            <li>Scholarship Tracker <ChevronRight size={14} /></li>
          </ul>
          <button className="btn-secondary-outline">View All Summary Sheets</button>
        </div>

        {/* Mentors Section */}
        <div className="control-card mentors-preview dark-blue-card">
          <h4>Mentor Network</h4>
          <p className="subtext">Real transfer. Real stories. Real advice.</p>
          <div className="avatar-pile">
            <div className="mini-avatar">👩‍🎓</div>
            <div className="mini-avatar">👨‍🎓</div>
            <div className="mini-avatar">🧑‍🎓</div>
          </div>
          <button className="btn-primary-blue-filled">Connect with Mentors</button>
        </div>
      </aside>

    </div>
  );
};

export default App;