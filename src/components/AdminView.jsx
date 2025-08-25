import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Adminview = () => {
    const [uploads, setUploads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Function to fetch all renewal uploads
    const fetchAllRenewalUploads = async () => {
        setError(null); // Reset error state before fetching
        setLoading(true); // Set loading to true before fetching
        try {
            const response = await axios.get('http://localhost:3030/renewalupload/getAllUploads'); // Update this URL to your actual endpoint
            setUploads(response.data);
        } catch (error) {
            setError('Error retrieving upload data.'); // Set error message on failure
        } finally {
            setLoading(false); // Set loading to false after fetching or error
        }
    };

    useEffect(() => {
        fetchAllRenewalUploads(); // Fetch uploads on component mount
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return (
        <div>
            <p>{error}</p>
            <button onClick={fetchAllRenewalUploads} style={{ marginTop: '10px' }}>Retry</button>
        </div>
    );

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h2>All Renewal Upload Documents</h2>
            {uploads.length === 0 ? (
                <p>No upload data available.</p>
            ) : (
                <table style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    marginTop: '20px',
                    border: '1px solid #ddd'
                }}>
                    <thead>
                        <tr>
                            <th style={tableHeaderStyle}>#</th>
                           
                            <th style={tableHeaderStyle}>Username</th> {/* New column for Username */}
                            <th style={tableHeaderStyle}>Email</th> {/* New column for Email */}
                            <th style={tableHeaderStyle}>Registration Certificate</th>
                            <th style={tableHeaderStyle}>Vehicle Insurance</th>
                            <th style={tableHeaderStyle}>Pollution Certificate</th>
                            <th style={tableHeaderStyle}>Uploaded At</th>
                        </tr>
                    </thead>
                    <tbody>
                        {uploads.map((upload, index) => (
                            <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
                                <td style={tableCellStyle}>{index + 1}</td>
                                <td style={tableCellStyle}>{upload.userId.name}</td> {/* Display Username */}
                                <td style={tableCellStyle}>{upload.userId.email}</td> {/* Display Email */}
                                <td style={tableCellStyle}>
                                    <a href={`http://localhost:3030/${upload.registration}`} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                        View PDF
                                    </a>
                                </td>
                                <td style={tableCellStyle}>
                                    <a href={`http://localhost:3030/${upload.vehicleInsurance}`} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                        View PDF
                                    </a>
                                </td>
                                <td style={tableCellStyle}>
                                    <a href={`http://localhost:3030/${upload.pollutionCertificate}`} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                        View PDF
                                    </a>
                                </td>
                                <td style={tableCellStyle}>
                                    {new Date(upload.uploadDate).toLocaleString()} {/* Use 'uploadedAt' instead of 'uploadDate' */}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

// Styles for table header and cells
const tableHeaderStyle = {
    border: '1px solid #ddd',
    padding: '12px',
    backgroundColor: '#f2f2f2',
    fontWeight: 'bold',
    textAlign: 'left'
};

const tableCellStyle = {
    border: '1px solid #ddd',
    padding: '12px'
};

const linkStyle = {
    color: '#007bff',
    textDecoration: 'none'
};

export default Adminview;
