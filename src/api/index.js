// eslint-disable-next-line no-unused-vars
import { request } from "./helpers";

/**
 * Pull vehicles information
 *
 * @return {Promise<Array.<vehicleSummaryPayload>>}
 */

export default async function getData() {
    return request("/api/vehicles.json").then((vehicles) =>
        vehicles.map(({ apiUrl, ...vehicle }) => {
            const detail = request(apiUrl);

            if (!detail) return null;

            return { ...vehicle, ...detail };
        }),
    );
}
