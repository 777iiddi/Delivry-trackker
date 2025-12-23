import { useState, useEffect } from "react";
import { updateLivraison, getColisByStatus } from "../services/api";
import { COLIS_STATUS } from "../utils/constants";

const HubDashboard = () => {
    const [incomingColis, setIncomingColis] = useState([]);
    const [outgoingColis, setOutgoingColis] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchLists();
    }, []);

    const fetchLists = async () => {
        try {
            const incoming = await getColisByStatus(COLIS_STATUS.IN_TRANSIT_FROM_SUPPLIER);
            setIncomingColis(incoming.data._embedded?.colises || []);

            const outgoing = await getColisByStatus(COLIS_STATUS.ARRIVED_AT_RABAT);
            setOutgoingColis(outgoing.data._embedded?.colises || []);
        } catch (e) {
            console.error(e);
        }
    };

    const executeAction = async (id, action, successMsg) => {
        setLoading(true);
        try {
            await updateLivraison(id, action);
            alert("✅ " + successMsg);
            fetchLists();
        } catch (e) {
            alert("Error: " + (e.response?.data || e.message));
        } finally {
            setLoading(false);
        }
    };

    const ColisTable = ({ list, actionLabel, actionName, successMsg, btnClass }) => (
        <div style={{ marginTop: '1rem' }}>
            {list.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>No packages in this queue.</p>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <tbody>
                        {list.map(colis => (
                            <tr key={colis.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '0.75rem' }}>{colis.trackingNumber}</td>
                                <td style={{ padding: '0.75rem' }}>{colis.destinationAddress}</td>
                                <td style={{ padding: '0.75rem', textAlign: 'right' }}>
                                    <button
                                        onClick={() => executeAction(colis.id, actionName, successMsg)}
                                        className={`btn ${btnClass}`}
                                        style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}
                                        disabled={loading}
                                    >
                                        {actionLabel}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );

    return (
        <div className="card" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏢</div>
                <h3 className="text-xl font-bold">Hub Logistics Center</h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                {/* Incoming Column */}
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '1rem' }}>
                    <h4 style={{ margin: '0 0 1rem 0', color: '#60a5fa' }}>⬇️ Arrivals (From Supplier)</h4>
                    <ColisTable
                        list={incomingColis}
                        actionLabel="Receive"
                        actionName="receive"
                        successMsg="Package Received at Hub"
                        btnClass="btn-secondary"
                    />
                </div>

                {/* Outgoing Column */}
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '1rem' }}>
                    <h4 style={{ margin: '0 0 1rem 0', color: '#fbbf24' }}>🚚 Dispatch (To Agent)</h4>
                    <ColisTable
                        list={outgoingColis}
                        actionLabel="Dispatch"
                        actionName="dispatch"
                        successMsg="Package Dispatched for Delivery"
                        btnClass="btn-primary"
                    />
                </div>
            </div>
        </div>
    );
};

export default HubDashboard;
