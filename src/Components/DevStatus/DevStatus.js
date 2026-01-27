import React from "react";
import "./DevStatus.css";

export default function DevStatus() {
  const techStack = [
    {
      category: "Frontend Framework",
      items: [
        { name: "React", version: "16.13.1", purpose: "Core UI framework", status: "✅ Implemented" },
        { name: "React DOM", version: "16.13.1", purpose: "DOM rendering", status: "✅ Implemented" },
        { name: "React Router", version: "5.1.2", purpose: "Client-side routing", status: "✅ Implemented" },
        { name: "React Router DOM", version: "5.1.2", purpose: "DOM bindings for routing", status: "✅ Implemented" }
      ]
    },
    {
      category: "Build Tools & Development",
      items: [
        { name: "React Scripts", version: "3.4.1", purpose: "Build toolchain & dev server", status: "✅ Implemented" },
        { name: "Node.js", version: "16.x (Docker)", purpose: "Runtime environment", status: "✅ Implemented" },
        { name: "Docker", version: "Latest", purpose: "Containerization", status: "✅ Implemented" },
        { name: "Docker Compose", version: "Latest", purpose: "Multi-container orchestration", status: "✅ Implemented" }
      ]
    },
    {
      category: "Testing Framework",
      items: [
        { name: "@testing-library/jest-dom", version: "4.2.4", purpose: "Jest DOM matchers", status: "✅ Available" },
        { name: "@testing-library/react", version: "9.5.0", purpose: "React component testing", status: "✅ Available" },
        { name: "@testing-library/user-event", version: "7.2.1", purpose: "User interaction testing", status: "✅ Available" }
      ]
    },
    {
      category: "Styling & UI",
      items: [
        { name: "CSS3", version: "Latest", purpose: "Custom styling", status: "✅ Implemented" },
        { name: "Bootstrap", version: "4.x (CDN)", purpose: "UI components & grid", status: "✅ Implemented" },
        { name: "Font Awesome", version: "5.x (CDN)", purpose: "Icons", status: "✅ Implemented" }
      ]
    }
  ];

  const features = [
    {
      category: "✅ Implemented Features",
      items: [
        "Single Page Application (SPA) architecture",
        "Component-based React structure",
        "Responsive design for mobile and desktop",
        "React Router navigation",
        "Home page with hero section",
        "Features showcase (How We Work)",
        "Donation items grid layout",
        "Call-to-action components",
        "Docker development environment",
        "Makefile automation"
      ]
    },
    {
      category: "🚧 In Progress",
      items: [
        "Donation flow components (UI structure ready)",
        "User authentication UI elements",
        "Multi-step form navigation",
        "Location-based services setup"
      ]
    },
    {
      category: "📋 Planned Features",
      items: [
        "Backend API integration",
        "Database connectivity",
        "User registration & login",
        "Real-time donation tracking",
        "Geolocation services",
        "Payment gateway integration",
        "Admin dashboard",
        "Mobile app version"
      ]
    }
  ];

  const issues = [
    {
      priority: "🔴 Critical",
      items: [
        {
          issue: "Node.js Compatibility",
          description: "react-scripts 3.4.1 incompatible with Node.js 18+",
          solution: "✅ Resolved with Docker Node.js 16 environment"
        },
        {
          issue: "Missing Backend",
          description: "No server-side API or database integration",
          solution: "🚧 Backend development planned for Phase 1"
        }
      ]
    },
    {
      priority: "🟡 Medium Priority",
      items: [
        {
          issue: "Outdated Dependencies",
          description: "React 16.13.1, security vulnerabilities in older packages",
          solution: "📋 Planned upgrade to React 18.x"
        },
        {
          issue: "Incomplete Components",
          description: "Pickup flow components are mostly empty shells",
          solution: "🚧 Form implementation in progress"
        }
      ]
    }
  ];

  const roadmap = [
    {
      phase: "Phase 1: Core Functionality",
      timeline: "Next 2-3 months",
      items: [
        "Backend API development (Node.js/Express)",
        "Database setup (PostgreSQL/MongoDB)",
        "User authentication system",
        "Complete donation flow forms",
        "State management implementation"
      ]
    },
    {
      phase: "Phase 2: Advanced Features",
      timeline: "3-6 months",
      items: [
        "Geolocation integration",
        "Google Maps integration",
        "Real-time updates with WebSockets",
        "Push notifications",
        "In-app messaging system"
      ]
    },
    {
      phase: "Phase 3: Platform Expansion",
      timeline: "6-12 months",
      items: [
        "React Native mobile app",
        "Admin dashboard & analytics",
        "Payment gateway integration",
        "Route optimization algorithms",
        "Advanced reporting tools"
      ]
    }
  ];

  return (
    <div className="dev-status-container">
      <div className="container">
        <div className="dev-status-header">
          <div className="dev-status-logo">
            <span className="dev-logo-pandemic">Pandemic</span>
            <span className="dev-logo-relief">Relief</span>
            <span className="dev-logo-connect">Connect</span>
          </div>
          <h1>Development Status & Project Overview</h1>
          <div className="project-info">
            <div className="info-card">
              <h3>Pandemic Relief Connect Platform</h3>
              <p><strong>Version:</strong> 0.1.0</p>
              <p><strong>Status:</strong> Development Phase</p>
              <p><strong>Last Updated:</strong> January 2025</p>
            </div>
          </div>
        </div>

        {/* Technology Stack Section */}
        <section className="tech-stack-section">
          <h2>Technology Stack & Libraries</h2>
          {techStack.map((category, index) => (
            <div key={index} className="tech-category">
              <h3>{category.category}</h3>
              <div className="tech-grid">
                {category.items.map((tech, techIndex) => (
                  <div key={techIndex} className="tech-card">
                    <div className="tech-header">
                      <h4>{tech.name}</h4>
                      <span className="version-badge">{tech.version}</span>
                    </div>
                    <p className="tech-purpose">{tech.purpose}</p>
                    <span className={`status-badge ${tech.status.includes('✅') ? 'implemented' : 'available'}`}>
                      {tech.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Features Section */}
        <section className="features-section">
          <h2>Features & Functionality</h2>
          <div className="features-grid">
            {features.map((category, index) => (
              <div key={index} className="feature-category">
                <h3>{category.category}</h3>
                <ul>
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Issues Section */}
        <section className="issues-section">
          <h2>Known Issues & Technical Debt</h2>
          {issues.map((priority, index) => (
            <div key={index} className="priority-group">
              <h3>{priority.priority}</h3>
              {priority.items.map((issue, issueIndex) => (
                <div key={issueIndex} className="issue-card">
                  <h4>{issue.issue}</h4>
                  <p><strong>Description:</strong> {issue.description}</p>
                  <p><strong>Solution:</strong> {issue.solution}</p>
                </div>
              ))}
            </div>
          ))}
        </section>

        {/* Roadmap Section */}
        <section className="roadmap-section">
          <h2>Development Roadmap</h2>
          <div className="roadmap-timeline">
            {roadmap.map((phase, index) => (
              <div key={index} className="phase-card">
                <div className="phase-header">
                  <h3>{phase.phase}</h3>
                  <span className="timeline-badge">{phase.timeline}</span>
                </div>
                <ul>
                  {phase.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Project Stats */}
        <section className="stats-section">
          <h2>Project Statistics</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Components</h3>
              <div className="stat-number">15+</div>
              <p>React Components</p>
            </div>
            <div className="stat-card">
              <h3>Dependencies</h3>
              <div className="stat-number">8</div>
              <p>Core Libraries</p>
            </div>
            <div className="stat-card">
              <h3>Routes</h3>
              <div className="stat-number">3</div>
              <p>Application Routes</p>
            </div>
            <div className="stat-card">
              <h3>Assets</h3>
              <div className="stat-number">8</div>
              <p>Image Assets</p>
            </div>
          </div>
        </section>

        {/* Quick Commands */}
        <section className="commands-section">
          <h2>Quick Development Commands</h2>
          <div className="commands-grid">
            <div className="command-card">
              <h4>Start Development</h4>
              <code>make start</code>
            </div>
            <div className="command-card">
              <h4>View Logs</h4>
              <code>make logs</code>
            </div>
            <div className="command-card">
              <h4>Run Tests</h4>
              <code>make test</code>
            </div>
            <div className="command-card">
              <h4>Build Production</h4>
              <code>make prod</code>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}