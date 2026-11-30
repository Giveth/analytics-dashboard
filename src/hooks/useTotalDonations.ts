import { useEffect, useState } from 'react';
import { statsGQLRequest } from '../lib/requests';
import { IFetchTotalDonationsUSD, IResFormat } from '../types/gql';
import { formatDateToISO, showToastError } from '../lib/helpers';
import { fetchTotalDonationsUSD } from '../gql/gqlDonations';

const useTotalDonations = (
	fromDate: Date,
	toDate: Date,
	selectedNetworkId?: number,
	onlyVerified?: boolean,
	onlyEndaoment?: boolean,
) => {
	const [totalDonations, setTotalDonations] = useState<IResFormat>();
	const [loading, setLoading] = useState<boolean>(true);

	useEffect(() => {
		// Set by the cleanup, so a reply to a superseded request is ignored.
		let stale = false;
		!loading && setLoading(true);
		const variables = {
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
			networkId: selectedNetworkId,
			onlyVerified,
			onlyEndaoment,
		};
		statsGQLRequest(fetchTotalDonationsUSD, variables)
			.then((res: IFetchTotalDonationsUSD) => {
				if (stale) return;
				const total = res.data.donationsTotalUsdPerDate;
				setTotalDonations(total);
			})
			.catch(err => !stale && showToastError(err))
			.finally(() => !stale && setLoading(false));
		return () => {
			stale = true;
		};
	}, [fromDate, toDate, selectedNetworkId, onlyVerified, onlyEndaoment]);

	return { totalDonations, loading };
};

export default useTotalDonations;
