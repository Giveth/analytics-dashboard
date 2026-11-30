import { useEffect, useState } from 'react';
import { statsGQLRequest } from '../lib/requests';
import { showToastError } from '../lib/helpers';

interface IResult<T> {
	key: string;
	data?: T;
	error?: string;
}

// For the stats that come as a total plus an optional monthly breakdown: the
// total is the metric itself, so a reply without it is not usable.
export const requireTotal = <T extends { total?: number | null }>(
	value?: T | null,
) => (typeof value?.total === 'number' ? value : undefined);

/**
 * Runs one giveth-v6-core stats query and reports it as exactly one of:
 * loading, data (zero and empty results included) or error.
 *
 * Every result is stored with the variables it was requested for and is only
 * handed out while those are still the current ones. So a caller can never
 * show another filter's data, not even for the render between a filter change
 * and the start of the next request, and a failure leaves no earlier data
 * behind.
 *
 * `select` must be a stable (module-level) function; see statsGQLRequest.
 */
const useStatsQuery = <T>(
	query: string,
	variables: {},
	select: (data: any) => T | null | undefined,
) => {
	const key = JSON.stringify(variables);
	const [result, setResult] = useState<IResult<T>>();

	useEffect(() => {
		// Set by the cleanup, so a reply to a superseded request is ignored.
		let stale = false;
		setResult(undefined);
		statsGQLRequest(query, JSON.parse(key), select)
			.then(data => {
				if (!stale) setResult({ key, data });
			})
			.catch(err => {
				if (stale) return;
				showToastError(err);
				setResult({
					key,
					error: err instanceof Error ? err.message : String(err),
				});
			});
		return () => {
			stale = true;
		};
	}, [query, key, select]);

	const current = result?.key === key ? result : undefined;
	return {
		data: current?.data,
		error: current?.error,
		loading: !current,
	};
};

export default useStatsQuery;
