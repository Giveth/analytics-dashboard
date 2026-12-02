import config from '../configuration';

// A server that accepts the connection but never answers would otherwise
// leave a chart spinning until the browser gives up, with a bare "Failed to
// fetch".
const REQUEST_TIMEOUT_MS = 60_000;
// giveth-v6-core answers every stats query in well under a second.
const STATS_REQUEST_TIMEOUT_MS = 20_000;

const firstErrorMessage = (body: any): string | undefined => {
	const message = body?.errors?.[0]?.message;
	return typeof message === 'string' && message ? message : undefined;
};

// A failed response need not carry JSON at all (a proxy's HTML 502 page, an
// empty body), so prefer the backend's own message and fall back to the status.
async function httpErrorMessage(url: string, response: Response) {
	const body = await response.json().catch(error => {
		// The deadline can also expire while the body is still arriving. That
		// is a timeout, not an HTTP error, so let postRequest report it.
		if (error?.name === 'AbortError') throw error;
		return undefined;
	});
	const message = Array.isArray(body?.message)
		? body.message.join(', ')
		: body?.message;
	if (typeof message === 'string' && message) return message;
	return (
		firstErrorMessage(body) ??
		`${new URL(url).host} responded with HTTP ${response.status}${
			response.statusText ? ` ${response.statusText}` : ''
		}`
	);
}

function postRequest(
	url: string,
	body: {},
	timeoutMs: number = REQUEST_TIMEOUT_MS,
) {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), timeoutMs);
	try {
		return fetch(url, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(body),
			signal: controller.signal,
		})
			.then(async response => {
				if (response.ok) {
					return await response.json();
				}
				throw new Error(await httpErrorMessage(url, response));
			})
			.catch(error =>
				Promise.reject(
					error?.name === 'AbortError'
						? new Error(
								`${new URL(url).host} did not respond within ${
									timeoutMs / 1000
								}s`,
						  )
						: error,
				),
			)
			.finally(() => clearTimeout(timeout));
	} catch (error) {
		clearTimeout(timeout);
		return Promise.reject(error);
	}
}

// Every Giveth platform statistic comes from giveth-v6-core. The stats queries
// are public.
//
// `select` picks the value the caller needs out of `data` and returns
// null/undefined when it is not there. GraphQL reports a failed query with
// HTTP 200, an `errors` array and a null in place of the failed field, so a
// missing value is rejected with the server's own message. A reply that
// carries `errors` but still has the value (a partial result) is passed on.
export function statsGQLRequest<T>(
	query: string,
	variables: {},
	select: (data: any) => T | null | undefined,
): Promise<T> {
	return postRequest(
		config.CORE_BACKEND_LINK,
		{ query, variables },
		STATS_REQUEST_TIMEOUT_MS,
	).then(res => {
		const value = res?.data ? select(res.data) : undefined;
		if (value === null || value === undefined) {
			throw new Error(
				firstErrorMessage(res) ??
					`${
						new URL(config.CORE_BACKEND_LINK).host
					} returned no data`,
			);
		}
		return value;
	});
}

export function deVouchGQLRequest(query: string, variables: {} = {}) {
	return postRequest(config.DEVOUCH_BACKEND_URL, { query, variables });
}
