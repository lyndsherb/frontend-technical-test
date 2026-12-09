// eslint-disable-next-line no-unused-vars
import { request } from "./helpers";

/**
 * Pull vehicles information
 *
 * @return {Promise<Array.<vehicleSummaryPayload>>}
 */

export default async function getData() {
    const vehicles = await request("/api/vehicles.json");
    if (!vehicles) throw new Error("No vehicles found");

    const details = await Promise.all(
        vehicles.map((vehicle) => request(vehicle.apiUrl)),
    );

    return details
        .map((detail) => {
            if (!detail || !detail.price) {
                return null;
            }

            const vehicle = vehicles.find((veh) => veh.id === detail.id);

            if (!vehicle) {
                return null;
            }

            return { ...vehicle, ...detail };
        })
        .filter(Boolean);
}
