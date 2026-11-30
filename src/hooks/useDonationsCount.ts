import { useEffect, useState } from 'react';
import { statsGQLRequest } from '../lib/requests';
import { IFetchDonationsCount, IResFormat } from '../types/gql';
import { formatDateToISO, showToastError } from '../lib/helpers';
import { fetchDonationsCount } from '../gql/gqlDonations';

const useDonationsCount = (
	fromDate: Date,
	toDate: Date,
	selectedNetworkId?: number,
	onlyVerified?: boolean,
	onlyEndaoment?: boolean,
) => {
	const [donationsCount, setDonationsCount] = useState<IResFormat>();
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
		statsGQLRequest(fetchDonationsCount, variables)
			.then((res: IFetchDonationsCount) => {
				if (stale) return;
				setDonationsCount(res.data.totalDonationsNumberPerDate);
			})
			.catch(err => !stale && showToastError(err))
			.finally(() => !stale && setLoading(false));
		return () => {
			stale = true;
		};
	}, [fromDate, toDate, selectedNetworkId, onlyVerified, onlyEndaoment]);

	return { donationsCount, loading };
};

export default useDonationsCount;
