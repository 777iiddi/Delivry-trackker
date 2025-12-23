import { useState, useEffect } from "react";
import { updateLivraison, getColisByStatus, getErrorMsg } from "../services/api";
import { COLIS_STATUS } from "../utils/constants";

const SupplierDashboard = () => {
    const [pendingColis, setPendingColis] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchPendingColis();
    }, []);

    const fetchPendingColis = async () => {
        try {
            const res = await getColisByStatus(COLIS_STATUS.CREATED);
            setPendingColis(res.data._embedded?.colises || []);
        } catch (e) {
            console.error(e);
        }
    };

    const handleShip = async (id) => {
        if (!id) return;
        setLoading(true);
        try {
            await updateLivraison(id, "ship");
            alert("✅ Colis sent to Morocco (In Transit)!");
            fetchPendingColis(); // Refresh list
        } catch (e) {
            alert("Error: " + getErrorMsg(e));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚢</div>
                <h3 className="text-xl font-bold">China Warehouse Ops</h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                    Here are the orders ready to be shipped from Shenzhen to Morocco.
                </p>
            </div>

            {pendingColis.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.02)', borderRadius: '1rem' }}>
                    No packages pending for shipment.
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Tracking</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Destination</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Client</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pendingColis.map(colis => (
                                <tr key={colis.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 500 }}>{colis.trackingNumber}</td>
                                    <td style={{ padding: '1rem' }}>{colis.destinationAddress}</td>
                                    <td style={{ padding: '1rem' }}>{colis.username || 'Unknown'}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <button
                                            onClick={() => handleShip(colis.id)}
                                            className="btn btn-primary"
                                            style={{ padding: '0.4rem 1rem', fontSize: '0.875rem' }}
                                            disabled={loading}
                                        >
                                            {loading ? '...' : '🛫 Ship'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default SupplierDashboard;
