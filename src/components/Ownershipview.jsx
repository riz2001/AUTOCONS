import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Ownershipview = () => {
    const [transfers, setTransfers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchTransfers = async () => {
        setError(null); // Reset error state before fetching
        setLoading(true); // Set loading to true before fetching
        try {
            const response = await axios.get('http://localhost:3030/ownershiptransfers');
            setTransfers(response.data);
        } catch (err) {
            setError('Error fetching ownership transfers'); // Set error message on failure
        } finally {
            setLoading(false); // Set loading to false after fetching
        }
    };

    useEffect(() => {
        fetchTransfers(); // Fetch transfers on component mount
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return (
        <div>
            <p>{error}</p>
            <button onClick={fetchTransfers} style={{ marginTop: '10px' }}>Retry</button>
        </div>
    );

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h2>Ownership Transfer Records</h2>
            {transfers.length === 0 ? (
                <p>No ownership transfer records available.</p>
            ) : (
                <table style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    marginTop: '20px',
                    border: '1px solid #ddd'
                }}>
                    <thead>
                        <tr>
                            <th style={{
                                border: '1px solid #ddd',
                                padding: '12px',
                                backgroundColor: '#f2f2f2',
                                fontWeight: 'bold',
                                textAlign: 'left'
                            }}>Owner's Name</th>
                            <th style={{
                                border: '1px solid #ddd',
                                padding: '12px',
                                backgroundColor: '#f2f2f2',
                                fontWeight: 'bold',
                                textAlign: 'left'
                            }}>Registration Certificate</th>
                            <th style={{
                                border: '1px solid #ddd',
                                padding: '12px',
                                backgroundColor: '#f2f2f2',
                                fontWeight: 'bold',
                                textAlign: 'left'
                            }}>Buyer's Aadhaar</th>
                            <th style={{
                                border: '1px solid #ddd',
                                padding: '12px',
                                backgroundColor: '#f2f2f2',
                                fontWeight: 'bold',
                                textAlign: 'left'
                            }}>Form 29</th>
                            <th style={{
                                border: '1px solid #ddd',
                                padding: '12px',
                                backgroundColor: '#f2f2f2',
                                fontWeight: 'bold',
                                textAlign: 'left'
                            }}>Form 30</th>
                            <th style={{
                                border: '1px solid #ddd',
                                padding: '12px',
                                backgroundColor: '#f2f2f2',
                                fontWeight: 'bold',
                                textAlign: 'left'
                            }}>Transfer Date</th>
                            <th style={{
                                border: '1px solid #ddd',
                                padding: '12px',
                                backgroundColor: '#f2f2f2',
                                fontWeight: 'bold',
                                textAlign: 'left'
                            }}>User Email</th>
                            <th style={{
                                border: '1px solid #ddd',
                                padding: '12px',
                                backgroundColor: '#f2f2f2',
                                fontWeight: 'bold',
                                textAlign: 'left'
                            }}>User Phone</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transfers.map((transfer, index) => (
                            <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
                                <td style={{ border: '1px solid #ddd', padding: '12px' }}>{transfer.ownerName}</td>
                                <td style={{ border: '1px solid #ddd', padding: '12px' }}>
                                    <a href={`http://localhost:3030/${transfer.registrationCertificate}`} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', textDecoration: 'none' }}>View</a>
                                </td>
                                <td style={{ border: '1px solid #ddd', padding: '12px' }}>
                                    <a href={`http://localhost:3030/${transfer.buyersAadhaar}`} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', textDecoration: 'none' }}>View</a>
                                </td>
                                <td style={{ border: '1px solid #ddd', padding: '12px' }}>
                                    <a href={`http://localhost:3030/${transfer.form29}`} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', textDecoration: 'none' }}>View</a>
                                </td>
                                <td style={{ border: '1px solid #ddd', padding: '12px' }}>
                                    <a href={`http://localhost:3030/${transfer.form30}`} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', textDecoration: 'none' }}>View</a>
                                </td>
                                <td style={{ border: '1px solid #ddd', padding: '12px' }}>
                                    {new Date(transfer.transferDate).toLocaleDateString()}
                                </td>
                                <td style={{ border: '1px solid #ddd', padding: '12px' }}>{transfer.userId.email}</td>
                                <td style={{ border: '1px solid #ddd', padding: '12px' }}>{transfer.userId.phone}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default Ownershipview;
