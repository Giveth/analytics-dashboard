import useStatsQuery from './useStatsQuery';
import { IFetchTotalDonationsPerCategory } from '../types/gql';
import { formatDateToISO } from '../lib/helpers';
import { fetchTotalDonationsPerCategory } from '../gql/gqlDonations';

const selectCategoryDonations = (
	data: IFetchTotalDonationsPerCategory['data'],
) => data.totalDonationsPerCategory;

const useCategoryDonations = (
	fromDate: Date,
	toDate: Date,
	selectedNetworkId?: number,
	onlyVerified?: boolean,
	onlyEndaoment?: boolean,
) => {
	const {
		data: categoryDonations,
		loading,
		error,
	} = useStatsQuery(
		fetchTotalDonationsPerCategory,
		{
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
			networkId: selectedNetworkId,
			onlyVerified,
			onlyEndaoment,
		},
		selectCategoryDonations,
	);

	return { categoryDonations, loading, error };
};

export default useCategoryDonations;
