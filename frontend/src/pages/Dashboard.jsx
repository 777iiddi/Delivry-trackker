import { useAuth } from "../context/AuthContext";
import { ROLES } from "../utils/constants";
import ClientDashboard from "./ClientDashboard";
import SupplierDashboard from "./SupplierDashboard";
import HubDashboard from "./HubDashboard";
import AgentDashboard from "./AgentDashboard";

const Dashboard = () => {
    const { user, logout } = useAuth();

    // Quick role label helper
    const getRoleLabel = () => {
        if (!user) return "";
        return user.role.charAt(0).toUpperCase() + user.role.slice(1).toLowerCase();
    };

    return (
        <div className="page-container animate-fade-in">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                    <h1 className="title-gradient" style={{ fontSize: '2.5rem', fontWeight: 800, margin: 0 }}>
                        {getRoleLabel()} Dashboard
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Welcome back, {user.username}</p>
                </div>
                <button onClick={logout} className="btn btn-secondary">
                    Sign Out
                </button>
            </header>

            <main>
                {user.role === ROLES.CLIENT && <ClientDashboard />}
                {user.role === ROLES.FOURNISSEUR && <SupplierDashboard />}
                {user.role === ROLES.HUB && <HubDashboard />}
                {user.role === ROLES.AGENT && <AgentDashboard />}
            </main>
        </div>
    );
};

export default Dashboard;
