import { useEffect, useState } from 'react';
import { statsGQLRequest } from '../lib/requests';
import { IFetchNewDonorsCount } from '../types/gql';
import { formatDateToISO, showToastError } from '../lib/helpers';
import { fetchNewDonorsCount } from '../gql/gqlDonors';

const useNewDonorsCount = (fromDate: Date, toDate: Date) => {
	const [newDonorsCount, setNewDonorsCount] = useState<number>();
	const [loading, setLoading] = useState<boolean>(true);

	useEffect(() => {
		// Set by the cleanup, so a reply to a superseded request is ignored.
		let stale = false;
		!loading && setLoading(true);
		const variables = {
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
		};
		statsGQLRequest(fetchNewDonorsCount, variables)
			.then((res: IFetchNewDonorsCount) => {
				if (stale) return;
				setNewDonorsCount(res.data.newDonorsCountPerDate.total);
			})
			.catch(err => !stale && showToastError(err))
			.finally(() => !stale && setLoading(false));
		return () => {
			stale = true;
		};
	}, [fromDate, toDate]);

	return { newDonorsCount, loading };
};

export default useNewDonorsCount;
