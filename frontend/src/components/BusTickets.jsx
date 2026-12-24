import { useEffect, useState } from "react";
import Navbar from "./navbar";
import API from "../services/api";

function BusTickets(){
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        const loadTickets = async () => {
            try {
                const user = JSON.parse(localStorage.getItem("user") || "null");
                if (!user?.email) {
                    setError("Please sign in to view your tickets.");
                    return;
                }
                const res = await API.get("/booking", {
                    params: { email: user.email },
                });
                setTickets(res.data);
            } catch (err) {
                console.error("Failed to load tickets:", err);
                setError("Unable to load your tickets. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        loadTickets();
    }, []);

    return(
        <div className="app-container">
            <Navbar/>
            <main className="dashboard-content">
                <h1>My Tickets</h1>
                {loading ? <p>Loading tickets...</p> : error ? <p role="alert">{error}</p> : tickets.length === 0?( <p>No Tickets Booked Yet</p>
                ):( tickets.map((ticket) => (
                        <div key={ticket._id} className="card ticket-card">
                            <h3>{ticket.busNumber}</h3>
                            <p>{ticket.source} → {ticket.destination}</p>
                            <p> Seats: {ticket.seats} </p>
                            <p>Total Amount: ₹{ticket.totalAmount}</p>
                            <p> Booked By: {ticket.userName}</p>
                            <p>Booking Date:{" "} {new Date(ticket.createdAt).toLocaleDateString()}</p>
                            <p> Booking Time:{" "} {new Date(ticket.createdAt).toLocaleTimeString()}</p>
                        </div>
                    ))
                )}
            </main>
        </div>
    );
}

export default BusTickets;