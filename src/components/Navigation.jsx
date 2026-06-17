import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ScanLine, Network, FileDown } from 'lucide-react';

const Navigation = () => {
    return (
        <nav className="bottom-nav">
            <NavLink
                to="/"
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
                <LayoutDashboard size={24} />
                <span>Dashboard</span>
            </NavLink>
            <NavLink
                to="/scan"
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
                <ScanLine size={24} />
                <span>Scanner</span>
            </NavLink>
            <NavLink
                to="/network"
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
                <Network size={24} />
                <span>Network</span>
            </NavLink>
            <NavLink
                to="/report"
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
                <FileDown size={24} />
                <span>Report</span>
            </NavLink>
        </nav>
    );
};

export default Navigation;
