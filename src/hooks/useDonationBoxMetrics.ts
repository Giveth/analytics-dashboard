import { useEffect, useState } from 'react';
import { statsGQLRequest } from '../lib/requests';
import { IDonationBoxMetrics } from '../types/gql';
import { formatDateToISO, showToastError } from '../lib/helpers';
import { fetchDonationBoxMetrics } from '../gql/gqlDonations';

const useDonationBoxMetrics = (fromDate: Date, toDate: Date) => {
	const [donationMetrics, setDonationMetrics] =
		useState<IDonationBoxMetrics | null>(null);
	const [loading, setLoading] = useState<boolean>(true);

	useEffect(() => {
		// Set by the cleanup, so a reply to a superseded request is ignored.
		let stale = false;
		setLoading(true);
		const variables = {
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
		};
		statsGQLRequest(fetchDonationBoxMetrics, variables)
			.then(res => {
				if (stale) return;
				setDonationMetrics(res.data.donationMetrics);
			})
			.catch(err => !stale && showToastError(err))
			.finally(() => !stale && setLoading(false));
		return () => {
			stale = true;
		};
	}, [fromDate, toDate]);

	return { donationMetrics, loading };
};

export default useDonationBoxMetrics;
