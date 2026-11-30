import { useEffect, useState } from 'react';
import { statsGQLRequest } from '../lib/requests';
import { IDonationTokenStats, IFetchDonationTokenStats } from '../types/gql';
import { formatDateToISO, showToastError } from '../lib/helpers';
import { fetchDonationTokenStats } from '../gql/gqlDonations';

const useDonationTokenStats = (
	fromDate: Date,
	toDate: Date,
	selectedNetworkId?: number,
) => {
	const [tokenStats, setTokenStats] = useState<IDonationTokenStats[]>();
	const [loading, setLoading] = useState<boolean>(true);

	useEffect(() => {
		// Set by the cleanup, so a reply to a superseded request is ignored.
		let stale = false;
		!loading && setLoading(true);
		const variables = {
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
			networkId: selectedNetworkId,
		};
		statsGQLRequest(fetchDonationTokenStats, variables)
			.then((res: IFetchDonationTokenStats) => {
				if (stale) return;
				setTokenStats(res.data.getDonationStats);
			})
			.catch(err => !stale && showToastError(err))
			.finally(() => !stale && setLoading(false));
		return () => {
			stale = true;
		};
	}, [fromDate, toDate, selectedNetworkId]);

	return { tokenStats, loading };
};

export default useDonationTokenStats;
