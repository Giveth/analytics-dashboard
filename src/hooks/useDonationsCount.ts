import useStatsQuery, { requireTotal } from './useStatsQuery';
import { IFetchDonationsCount } from '../types/gql';
import { formatDateToISO } from '../lib/helpers';
import { fetchDonationsCount } from '../gql/gqlDonations';

const selectDonationsCount = (data: IFetchDonationsCount['data']) =>
	requireTotal(data.totalDonationsNumberPerDate);

const useDonationsCount = (
	fromDate: Date,
	toDate: Date,
	selectedNetworkId?: number,
	onlyVerified?: boolean,
	onlyEndaoment?: boolean,
) => {
	const {
		data: donationsCount,
		loading,
		error,
	} = useStatsQuery(
		fetchDonationsCount,
		{
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
			networkId: selectedNetworkId,
			onlyVerified,
			onlyEndaoment,
		},
		selectDonationsCount,
	);

	return { donationsCount, loading, error };
};

export default useDonationsCount;
