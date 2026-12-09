import React from "react";
import { CardImage } from "./VehicleList/image";

/**
 *
 * @param {vehicleSummaryPayload} vehicle
 * @returns <React.Element>
 */
export const VehicleCard = ({ vehicle }) => (
    <div className="vehicles__item" key={vehicle.id}>
        <CardImage media={vehicle.media} />
        <div className="item__content">
            <strong className="item__title">{vehicle.id}</strong>
            <p className="item__price">{`From ${vehicle.price}`}</p>
            <p className="item__description">{vehicle.description}</p>
        </div>
    </div>
);
