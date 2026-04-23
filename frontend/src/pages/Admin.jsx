import { useEffect, useState } from "react";

const Admin = () => {
    const [logs, setLogs] = useState([]);
    const [filteredLogs, setFilteredLogs] = useState([]);
    const [labFilter, setLabFilter] = useState("");
    
    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const res = await fetch("http://localhost:5000/api/attendance/logs");
                const data = await res.json();

                // ✅ Sort latest first
                const sorted = (data || []).sort(
                    (a, b) => new Date(b.entryTime) - new Date(a.entryTime)
                );

                setLogs(sorted);
                setFilteredLogs(sorted);
            } catch (error) {
                console.error("Error fetching logs:", error);
            }
        };

        fetchLogs();
    }, []);

    // 🔍 Filter by lab
    const handleFilter = () => {
        if (!labFilter) {
            setFilteredLogs(logs);
        } else {
            const filtered = logs.filter(
                (log) =>
                    log.labId &&
                    log.labId.toLowerCase() === labFilter.toLowerCase()
            );
            setFilteredLogs(filtered);
        }
    };

    return (
        <div className="container">
            <h2 style={{ marginBottom: "20px" }}>📊 Admin Dashboard</h2>
            
            <button 
                onClick={() => window.location.reload()}
                style={{ 
                    marginBottom: "20px", 
                    padding: "10px 20px", 
                    backgroundColor: "#dc3545", 
                    color: "white", 
                    border: "none", 
                    borderRadius: "5px", 
                    cursor: "pointer" 
                }}
            >
                Logout
            </button>

            {/* Filter Section */}
            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                <input
                    placeholder="Enter Lab ID (e.g., LAB101)"
                    value={labFilter}
                    onChange={(e) => setLabFilter(e.target.value)}
                />
                <button onClick={handleFilter}>Filter</button>
            </div>

            {/* Record count */}
            <p style={{ marginTop: "10px", fontSize: "14px" }}>
                Total Records: {filteredLogs.length}
            </p>

            {/* Logs Table */}
            {!filteredLogs || filteredLogs.length === 0 ? (
                <p style={{ marginTop: "20px" }}>No records found</p>
            ) : (
                <table
                    style={{
                        width: "100%",
                        marginTop: "20px",
                        borderCollapse: "separate",
                        borderSpacing: "0 10px",
                        tableLayout: "fixed",
                    }}
                >
                    <thead>
                        <tr
                            style={{
                                backgroundColor: "#2c7be5",
                                color: "white",
                                textAlign: "center",
                            }}
                        >
                            <th style={{ width: "20%", padding: "10px" }}>Name</th>
                            <th style={{ width: "15%", padding: "10px" }}>Roll No</th>
                            <th style={{ width: "15%", padding: "10px" }}>Lab</th>
                            <th style={{ width: "20%", padding: "10px" }}>Entry</th>
                            <th style={{ width: "20%", padding: "10px" }}>Exit</th>
                            <th style={{ width: "10%", padding: "10px" }}>Type</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredLogs.map((log) => (
                            <tr
                                key={log._id}
                                style={{
                                    textAlign: "center",
                                    backgroundColor: log.exitTime ? "white" : "#e8f5e9",
                                    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                                }}
                            >
                                <td style={{ padding: "10px" }}>
                                    <div style={{ fontWeight: "bold" }}>
                                        {log.userId?.name || "Unknown"}
                                    </div>
                                </td>

                                <td style={{ padding: "10px" }}>
                                    {log.userId?.rollNumber || "N/A"}
                                </td>

                                <td style={{ padding: "10px" }}>
                                    {log.labId || "N/A"}
                                </td>

                                <td style={{ padding: "10px", whiteSpace: "nowrap" }}>
                                    {log.entryTime
                                        ? new Date(log.entryTime).toLocaleString()
                                        : "N/A"}
                                </td>

                                <td style={{ padding: "10px", whiteSpace: "nowrap" }}>
                                    {log.exitTime ? (
                                        new Date(log.exitTime).toLocaleString()
                                    ) : (
                                        <span style={{ color: "green", fontWeight: "bold" }}>
                                            Active
                                        </span>
                                    )}
                                </td>

                                <td style={{ padding: "10px" }}>
                                    <span
                                        style={{
                                            color:
                                                log.exitType === "AUTO" ? "orange" : "blue",
                                            fontWeight: "bold",
                                        }}
                                    >
                                        {log.exitType || "N/A"}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default Admin;