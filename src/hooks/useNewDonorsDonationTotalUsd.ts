import { useEffect, useState } from 'react';
import { statsGQLRequest } from '../lib/requests';
import { IFetchNewDonorsDonationTotalUsd } from '../types/gql';
import { formatDateToISO, showToastError } from '../lib/helpers';
import { fetchNewDonorsDonationTotalUsd } from '../gql/gqlDonors';

const useNewDonorsDonationTotalUsd = (fromDate: Date, toDate: Date) => {
	const [newDonorsDonationTotalUsd, setNewDonorsDonationTotalUsd] =
		useState<number>();
	const [loading, setLoading] = useState<boolean>(true);

	useEffect(() => {
		// Set by the cleanup, so a reply to a superseded request is ignored.
		let stale = false;
		!loading && setLoading(true);
		const variables = {
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
		};
		statsGQLRequest(fetchNewDonorsDonationTotalUsd, variables)
			.then((res: IFetchNewDonorsDonationTotalUsd) => {
				if (stale) return;
				setNewDonorsDonationTotalUsd(
					res.data.newDonorsDonationTotalUsdPerDate.total,
				);
			})
			.catch(err => !stale && showToastError(err))
			.finally(() => !stale && setLoading(false));
		return () => {
			stale = true;
		};
	}, [fromDate, toDate]);

	return { newDonorsDonationTotalUsd, loading };
};

export default useNewDonorsDonationTotalUsd;
