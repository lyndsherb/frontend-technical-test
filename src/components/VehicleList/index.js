import React from "react";
import useData from "./useData";
import "./style.scss";
import { CardImage } from "./image";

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
        <div className="vehicles" data-testid="results">
            {vehicles.map((vehicle) => (
                <div className="vehicles__item" key={vehicle.id}>
                    <CardImage media={vehicle.media} />
                    <strong className="item__title">{vehicle.id}</strong>
                    <p className="item__price">From [price]</p>
                    <p className="item__description">Descriptive text</p>
                </div>
            ))}
        </div>
    ) : (
        <div data-testid="empty">No vehicles found</div>
    );
}
