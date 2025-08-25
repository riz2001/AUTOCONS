import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './renewal.css';

const Duplicateview = () => {
    const [duplicateRCs, setDuplicateRCs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDuplicateRCs = async () => {
            try {
                const response = await axios.get('http://localhost:3030/api/duplicate-rcs');
                console.log(response.data); // Check the structure of the returned data
                setDuplicateRCs(response.data);
            } catch (err) {
                setError('Error fetching duplicate RC records');
            } finally {
                setLoading(false);
            }
        };

        fetchDuplicateRCs();
    }, []);

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return (
            <div>
                <p>{error}</p>
                <button onClick={() => setLoading(true)} style={{ marginTop: '10px' }}>Retry</button>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h2>Duplicate RC Records</h2>
            {duplicateRCs.length === 0 ? (
                <p>No duplicate records available.</p>
            ) : (
                <table style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    marginTop: '20px',
                    border: '1px solid #ddd'
                }}>
                    <thead>
                        <tr>
                            <th style={headerStyle}>Registration Certificate</th>
                            <th style={headerStyle}>Newspaper Advertisement</th>
                            <th style={headerStyle}>Aadhaar</th>
                            <th style={headerStyle}>Upload Date</th>
                            <th style={headerStyle}>User Name</th>  {/* Added User Name */}
                            <th style={headerStyle}>User Phone</th> {/* Added User Phone */}
                            <th style={headerStyle}>User Email</th> {/* Added User Email */}
                        </tr>
                    </thead>
                    <tbody>
                        {duplicateRCs.map((rc, index) => (
                            <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
                                <td style={cellStyle}>
                                    <a href={`http://localhost:3030/${rc.registrationCertificate}`} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                        View
                                    </a>
                                </td>
                                <td style={cellStyle}>
                                    <a href={`http://localhost:3030/${rc.newspaperAdvertisement}`} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                        View
                                    </a>
                                </td>
                                <td style={cellStyle}>
                                    <a href={`http://localhost:3030/${rc.aadhaar}`} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                        View
                                    </a>
                                </td>
                                <td style={cellStyle}>
                                    {new Date(rc.uploadDate).toLocaleDateString()}
                                </td>
                                <td style={cellStyle}>{rc.userId.name}</td>  {/* Display User Name */}
                                <td style={cellStyle}>{rc.userId.phone}</td>  {/* Display User Phone */}
                                <td style={cellStyle}>{rc.userId.email}</td>  {/* Display User Email */}
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

// Styles
const headerStyle = {
    border: '1px solid #ddd',
    padding: '12px',
    backgroundColor: '#f2f2f2',
    fontWeight: 'bold',
    textAlign: 'left'
};

const cellStyle = {
    border: '1px solid #ddd',
    padding: '12px'
};

const linkStyle = {
    color: '#007bff',
    textDecoration: 'none'
};

export default Duplicateview;
