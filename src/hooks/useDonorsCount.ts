import { useEffect, useState } from 'react';
import { statsGQLRequest } from '../lib/requests';
import { IFetchDonorsCount, IResFormat } from '../types/gql';
import { formatDateToISO, showToastError } from '../lib/helpers';
import { fetchDonorsCount } from '../gql/gqlDonors';

const useDonorsCount = (
	fromDate: Date,
	toDate: Date,
	selectedNetworkId?: number,
	onlyEndaoment?: boolean,
) => {
	const [donorsCount, setDonorsCount] = useState<IResFormat>();
	const [loading, setLoading] = useState<boolean>(true);

	useEffect(() => {
		// Set by the cleanup, so a reply to a superseded request is ignored.
		let stale = false;
		!loading && setLoading(true);
		const variables = {
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
			networkId: selectedNetworkId,
			onlyEndaoment,
		};
		statsGQLRequest(fetchDonorsCount, variables)
			.then((res: IFetchDonorsCount) => {
				if (stale) return;
				setDonorsCount(res.data.totalDonorsCountPerDate);
			})
			.catch(err => !stale && showToastError(err))
			.finally(() => !stale && setLoading(false));
		return () => {
			stale = true;
		};
	}, [fromDate, toDate, selectedNetworkId, onlyEndaoment]);

	return { donorsCount, loading };
};

export default useDonorsCount;
