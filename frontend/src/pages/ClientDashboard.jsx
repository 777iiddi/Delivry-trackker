import { useState, useEffect } from "react";
import { createColis, getColis, getMyColis, updateLivraison } from "../services/api";
import { COLIS_STATUS } from "../utils/constants";
import { useAuth } from "../context/AuthContext";
import MapComponent from "../components/MapComponent";

const ClientDashboard = () => {
    const { user } = useAuth();
    const [trackingForSearch, setTrackingForSearch] = useState("");
    const [colis, setColis] = useState(null);
    const [myColisList, setMyColisList] = useState([]);

    // Form for ordering
    const [destination, setDestination] = useState("Casablanca, Morocco");
    const [isCreating, setIsCreating] = useState(false);

    useEffect(() => {
        if (user?.username) {
            fetchMyColis();
        }
    }, [user]);

    const fetchMyColis = async () => {
        try {
            const res = await getMyColis(user.username);
            setMyColisList(res.data._embedded?.colises || []);
        } catch (e) {
            console.error("Failed to fetch history", e);
        }
    };

    const handleCreateOrder = async (e) => {
        e.preventDefault();
        setIsCreating(true);
        try {
            const payload = {
                username: user.username,
                trackingNumber: "CN-MA-" + Math.random().toString(36).substr(2, 6).toUpperCase(), // China-Morocco prefix
                status: COLIS_STATUS.CREATED,

                // Scenario: Item coming from China
                senderName: "AliExpress / China Factory",
                originAddress: "Shenzhen, China",

                // Receiver is the logged in client
                receiverName: user.username,
                destinationAddress: destination,

                // Initial Location: Shenzhen, China
                latitude: 22.5431,
                longitude: 114.0579
            };

            const res = await createColis(payload);

            // Update local state
            const createdColis = { ...payload, id: res.data.id };
            setColis(createdColis);
            fetchMyColis();

            alert("🇨🇳 Order placed successfully!\nTracking: " + payload.trackingNumber + "\nYour package is currently in China.");

        } catch (e) {
            console.error(e);
            alert("Error placing order");
        } finally {
            setIsCreating(false);
        }
    };

    const handleSearch = async (e) => {
        e?.preventDefault();
        if (!trackingForSearch) return;
        try {
            const res = await getColis(trackingForSearch);
            setColis(res.data);
        } catch (e) {
            setColis(null);
            alert("Colis not found");
        }
    };

    const handleValidate = async (colisId) => {
        if (!colisId) return;
        try {
            await updateLivraison(colisId, "validate");
            fetchMyColis();
            if (colis && colis.id === colisId) {
                const updated = await getColis(colis.trackingNumber);
                setColis(updated.data);
            }
        } catch (e) {
            alert("Error validating: " + e.message);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>

                {/* Order Section */}
                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '0.5rem', display: 'flex', fontSize: '1.5rem' }}>🛍️</div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0 }}>Place International Order</h3>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                        Order item from <strong>China Warehouse</strong> to <strong>Morocco</strong>.
                    </p>

                    <form onSubmit={handleCreateOrder}>
                        <div className="input-group">
                            <label className="label">My Delivery Address (Casablanca)</label>
                            <input
                                className="input"
                                value={destination}
                                onChange={e => setDestination(e.target.value)}
                                required
                            />
                        </div>
                        <button className="btn btn-primary" style={{ width: '100%' }} disabled={isCreating}>
                            {isCreating ? 'Processing...' : '🛒 Buy Now (Import from China)'}
                        </button>
                    </form>
                </div>

                {/* Track Section */}
                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ background: 'var(--secondary)', padding: '0.5rem', borderRadius: '0.5rem', display: 'flex' }}>🔍</div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0 }}>Global Tracking</h3>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
                        <input
                            className="input"
                            placeholder="Tracking Number (CN-MA-...)"
                            value={trackingForSearch}
                            onChange={e => setTrackingForSearch(e.target.value)}
                        />
                        <button onClick={handleSearch} className="btn btn-secondary">Track</button>
                    </div>

                    {colis ? (
                        <div style={{ background: 'var(--surface)', borderRadius: '1rem', padding: '1.5rem', border: '1px solid var(--border)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{colis.trackingNumber}</span>
                                <span className={`badge badge-${colis.status}`}>{colis.status}</span>
                            </div>

                            {/* Always show Map if coords exist (China or otherwise) */}
                            {colis.latitude && colis.longitude ? (
                                <div style={{ marginBottom: '1rem' }}>
                                    <MapComponent
                                        lat={colis.latitude}
                                        lng={colis.longitude}
                                        popupText={`Current Location: ${colis.status}`}
                                    />
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                        <span>📍 {colis.originAddress}</span>
                                        <span>✈️</span>
                                        <span>🏠 {colis.destinationAddress}</span>
                                    </div>
                                </div>
                            ) : (
                                <div style={{ padding: '2rem', textAlign: 'center', border: '1px dashed var(--border)', borderRadius: '0.5rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                                    Location not updated.
                                </div>
                            )}

                            {colis.status === COLIS_STATUS.DELIVERED && (
                                <button onClick={() => handleValidate(colis.id)} className="btn btn-primary" style={{ width: '100%' }}>
                                    ✅ Confirm I Received It
                                </button>
                            )}
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Enter tracking number to locate package.</div>
                    )}
                </div>
            </div>

            <div className="card">
                <h3 className="text-xl font-bold mb-4">My Orders</h3>
                <div className="overflow-x-auto" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Tracking</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Status</th>
                                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {myColisList.map(c => (
                                <tr key={c.trackingNumber} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 500 }}>{c.trackingNumber}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span className={`badge badge-${c.status}`}>{c.status}</span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        {c.status === COLIS_STATUS.DELIVERED && (
                                            <button onClick={() => handleValidate(c.id)} className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.7rem' }}>
                                                Confirm
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ClientDashboard;
