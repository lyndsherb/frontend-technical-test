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
      // show the error in the console if it crops up
      // eslint-disable-next-line no-console
      console.error(error);
      return null;
    });
}
