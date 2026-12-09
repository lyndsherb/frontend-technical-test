import React from "react";
import useData from "./useData";
import "./style.scss";

export default function VehicleList() {
    // eslint-disable-next-line no-unused-vars
    const [loading, error, vehicles] = useData();

    if (loading) {
        return <div data-testid="loading">Loading</div>;
    }

    if (error) {
        return <div data-testid="error">{error}</div>;
    }

    return vehicles.length ? (
        <div data-testid="results">
            {vehicles.map((vehicle) => (
                <div key={vehicle.id}>{vehicle.id}</div>
            ))}
        </div>
    ) : (
        <div data-testid="empty">No vehicles found</div>
    );
}
