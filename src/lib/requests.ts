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
	const body = await response.json().catch(() => undefined);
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
// GraphQL reports a failed query with HTTP 200 and an `errors` array, usually
// with `data: null`. Reject here so that every caller can rely on `res.data`.
export function statsGQLRequest(query: string, variables: {} = {}) {
	return postRequest(
		config.CORE_BACKEND_LINK,
		{ query, variables },
		STATS_REQUEST_TIMEOUT_MS,
	).then(res => {
		if (res?.errors?.length || !res?.data) {
			throw new Error(
				firstErrorMessage(res) ??
					`${
						new URL(config.CORE_BACKEND_LINK).host
					} returned no data`,
			);
		}
		return res;
	});
}

export function deVouchGQLRequest(query: string, variables: {} = {}) {
	return postRequest(config.DEVOUCH_BACKEND_URL, { query, variables });
}
