export async function requestJson(url, options, fallbackMessage) {
  const response = await fetch(url, options);
  let result;

  try {
    result = await response.json();
  } catch {
    if (response.ok) {
      throw new Error("The server returned an invalid response.");
    }

    throw new Error(fallbackMessage);
  }

  if (!response.ok) {
    throw new Error(result?.message || fallbackMessage);
  }

  return result;
}
