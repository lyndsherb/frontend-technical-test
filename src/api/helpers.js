/**
 * A utility function to make a network api call
 *
 * @param {string} apiUrl
 * @return {Promise<Object>}
 */
export async function request(apiUrl) {
    try {
        const data = await fetch(apiUrl);

        if (!data.ok) {
            throw new Error("Problem loading data");
        }

        return data.json();
    } catch (error) {
        // show the error in the console if it crops up
        // eslint-disable-next-line no-console
        console.error(error);
        return null;
    }
}
