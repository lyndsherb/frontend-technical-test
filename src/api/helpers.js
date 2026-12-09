/**
 * A utility function to make a network api call
 *
 * @param {string} apiUrl
 * @return {Promise<Object>}
 */
export async function request(apiUrl) {
    return fetch(apiUrl)
        .then((data) => {
            if (data.status !== 200) {
                return null;
            }

            return data.json();
        })
        .catch((error) => {
            console.error("debug", error);
            return null;
        })
        .finally((data) => data);
}
