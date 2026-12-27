/** The address of the API's total of a list of durations. */
export function totalUrl(base, durations) {
  const url = new URL("/total", base);
  for (const duration of durations) url.searchParams.append("duration", duration);
  return url.href;
}

/** The API's total as text, such as "Total: 1h 30m". Throws an Error with the API's message when it refuses. */
export async function fetchTotal(base, durations) {
  const response = await fetch(totalUrl(base, durations));
  const text = await response.text();
  if (!response.ok) throw new Error(`The API answered ${response.status}: ${text}`);
  return text;
}
