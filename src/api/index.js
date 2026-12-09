// eslint-disable-next-line no-unused-vars
import { request } from "./helpers";

/**
 * Pull vehicles information
 *
 * @return {Promise<Array.<vehicleSummaryPayload>>}
 */

export default async function getData() {
    return request("/api/vehicles.json");
    // .then((vehicles) => {
    //     const list = [];
    //     vehicles.forEach(async (vehicle) => {
    //         request(vehicle.apiUrl).then((detail) => {
    //             if (detail && detail.price) {
    //                 list.push({ ...vehicle, ...detail });
    //             }
    //         });
    //     });

    //     return list;
    // });
}
