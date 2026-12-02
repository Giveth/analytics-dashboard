import useStatsQuery from './useStatsQuery';
import { IFetchDonationTokenStats } from '../types/gql';
import { formatDateToISO } from '../lib/helpers';
import { fetchDonationTokenStats } from '../gql/gqlDonations';

const selectTokenStats = (data: IFetchDonationTokenStats['data']) =>
	data.getDonationStats;

const useDonationTokenStats = (
	fromDate: Date,
	toDate: Date,
	selectedNetworkId?: number,
) => {
	const {
		data: tokenStats,
		loading,
		error,
	} = useStatsQuery(
		fetchDonationTokenStats,
		{
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
			networkId: selectedNetworkId,
		},
		selectTokenStats,
	);

	return { tokenStats, loading, error };
};

export default useDonationTokenStats;
