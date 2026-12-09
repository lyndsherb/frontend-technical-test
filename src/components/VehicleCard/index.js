import React from "react";
import { CardImage } from "../VehicleImage";
import "./style.scss";

/**
 *
 * @param {vehicleSummaryPayload} vehicle
 * @returns <React.Element>
 */
export const VehicleCard = ({ vehicle }) => (
    <div className="VehicleList__vehicle" key={vehicle.id}>
        <CardImage media={vehicle.media} />
        <div className="vehicle__content">
            <strong className="vehicle__title">{vehicle.id}</strong>
            <p className="vehicle__price">{`From ${vehicle.price}`}</p>
            <p className="vehicle__description">{vehicle.description}</p>
        </div>
    </div>
);
