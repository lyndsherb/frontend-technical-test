// eslint-disable-next-line no-unused-vars
import { request } from "./helpers";

/**
 * Pull vehicles information
 *
 * @return {Promise<Array.<vehicleSummaryPayload>>}
 */

export default async function getData() {
    const vehicles = await request("/api/vehicles.json");
    if (!vehicles) return [];

    const details = await Promise.all(
        vehicles.map((vehicle) => request(vehicle.apiUrl)),
    );

    return vehicles
        .map((vehicle, i) => {
            // @TODO: use ID instead of index. Will need to fix the tests to reflect this.
            if (!details[i] || !details[i].price) {
                return null;
            }

            return { ...vehicle, ...details[i] };
        })
        .filter(Boolean);
}
