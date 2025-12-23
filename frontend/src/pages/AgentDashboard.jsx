import { useState, useEffect } from "react";
import { updateLivraison, getColisByStatus } from "../services/api";
import { COLIS_STATUS } from "../utils/constants";

const AgentDashboard = () => {
    const [deliveries, setDeliveries] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchDeliveries();
    }, []);

    const fetchDeliveries = async () => {
        try {
            const res = await getColisByStatus(COLIS_STATUS.OUT_FOR_LOCAL_DELIVERY);
            setDeliveries(res.data._embedded?.colises || []);
        } catch (e) {
            console.error(e);
        }
    };

    const handleDeliver = async (id) => {
        setLoading(true);
        try {
            await updateLivraison(id, "deliver");
            alert("✅ Package successfully delivered!");
            fetchDeliveries();
        } catch (e) {
            alert("Error: " + (e.response?.data || e.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏍️</div>
                <h3 className="text-xl font-bold">Last Mile Delivery</h3>
                <p style={{ color: 'var(--text-secondary)' }}>You have {deliveries.length} packages to deliver.</p>
            </div>

            {deliveries.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.02)', borderRadius: '1rem' }}>
                    No packages assigned for delivery.
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Tracking</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Address</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Client</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {deliveries.map(colis => (
                                <tr key={colis.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 500 }}>{colis.trackingNumber}</td>
                                    <td style={{ padding: '1rem' }}>{colis.destinationAddress}</td>
                                    <td style={{ padding: '1rem' }}>{colis.receiverName}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <button
                                            onClick={() => handleDeliver(colis.id)}
                                            className="btn btn-primary"
                                            style={{ padding: '0.4rem 1rem', fontSize: '0.875rem', background: 'linear-gradient(135deg, #10b981, #059669)', border: 'none' }}
                                            disabled={loading}
                                        >
                                            {loading ? "..." : "✅ Deliver"}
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

export default AgentDashboard;
