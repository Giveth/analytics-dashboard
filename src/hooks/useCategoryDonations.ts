import { useEffect, useState } from 'react';
import { statsGQLRequest } from '../lib/requests';
import { fetchTotalDonationsPerCategory } from '../gql/gqlDonations';
import {
	IFetchTotalDonationsPerCategory,
	ITotalDonationsPerCategory,
} from '../types/gql';
import { formatDateToISO, showToastError } from '../lib/helpers';

const useCategoryDonations = (
	fromDate: Date,
	toDate: Date,
	selectedNetworkId?: number,
	onlyVerified?: boolean,
	onlyEndaoment?: boolean,
) => {
	const [categoryDonations, setCategoryDonations] =
		useState<ITotalDonationsPerCategory[]>();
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
		statsGQLRequest(fetchTotalDonationsPerCategory, variables)
			.then((res: IFetchTotalDonationsPerCategory) => {
				if (stale) return;
				const total = res.data.totalDonationsPerCategory;
				setCategoryDonations(total);
			})
			.catch(err => !stale && showToastError(err))
			.finally(() => !stale && setLoading(false));
		return () => {
			stale = true;
		};
	}, [fromDate, toDate, selectedNetworkId, onlyVerified, onlyEndaoment]);

	return { categoryDonations, loading };
};

export default useCategoryDonations;
