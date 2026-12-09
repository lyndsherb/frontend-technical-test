import React from "react";
import { VehicleImage } from "../VehicleImage";
import "./style.scss";

/**
 *
 * @param {vehicleSummaryPayload} vehicle
 * @returns <React.Element>
 */
export const VehicleCard = ({ vehicle }) => (
    <div className="VehicleCard">
        <VehicleImage media={vehicle.media} />
        <div className="VehicleCard__content">
            <strong className="VehicleCard__title">{vehicle.id}</strong>
            <p className="VehicleCard__price">{`From ${vehicle.price}`}</p>
            <p className="VehicleCard__description">{vehicle.description}</p>
        </div>
    </div>
);
