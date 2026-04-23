import { useRef, useState, useEffect } from "react";
import QrScanner from "qr-scanner";
import { scanQR, getOccupancy } from "../services/api";

const Dashboard = ({ user }) => {
    const videoRef = useRef(null);
    const scannerRef = useRef(null);

    const [result, setResult] = useState("");
    const [occupancy, setOccupancy] = useState(0);
    const [isScanning, setIsScanning] = useState(false);

    useEffect(() => {
        const interval = setInterval(async () => {
            const labId = "LAB101"; // temporary (we’ll improve this later)

            const occ = await getOccupancy(labId);
            setOccupancy(occ.occupancy);
        }, 5000); // every 5 seconds

        return () => clearInterval(interval);
    }, []);

    const startScanner = async () => {
        if (!videoRef.current) return;

        const scanner = new QrScanner(
            videoRef.current,
            async (scanResult) => {
                const decodedText = scanResult.data;
                console.log("Scanned:", decodedText);

                const res = await scanQR({
                    deviceId: localStorage.getItem("deviceId"),
                    labId: decodedText
                });

                setResult(`${res.message} (${res.type})`);

                const occ = await getOccupancy(decodedText);
                setOccupancy(occ.occupancy);
            },
            {
                returnDetailedScanResult: true,
                highlightScanRegion: true,
            }
        );

        await scanner.start();
        scannerRef.current = scanner;
        setIsScanning(true);
    };

    const stopScanner = () => {
        scannerRef.current?.stop();
        setIsScanning(false);
    };

    return (
        <div className="container">
            <h2>Welcome {user.name}</h2>
            <button onClick={() => {
                localStorage.removeItem("deviceId");
                window.location.reload();
            }}>
                Logout
            </button>

            <div className="video-box">
                <video ref={videoRef} style={{ width: "100%" }} />
            </div>

            {!isScanning ? (
                <button onClick={startScanner}>Start Scan</button>
            ) : (
                <button onClick={stopScanner}>Stop Scan</button>
            )}

            <h3>{result}</h3>
            <h3>Occupancy: {occupancy}</h3>
        </div>
    );
};

export default Dashboard;