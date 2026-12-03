import useStatsQuery, { requireTotal } from './useStatsQuery';
import { IFetchTotalDonationsUSD } from '../types/gql';
import { formatDateToISO } from '../lib/helpers';
import { fetchTotalDonationsUSD } from '../gql/gqlDonations';

const selectTotalDonations = (data: IFetchTotalDonationsUSD['data']) =>
	requireTotal(data.donationsTotalUsdPerDate);

const useTotalDonations = (
	fromDate: Date,
	toDate: Date,
	selectedNetworkId?: number,
	onlyVerified?: boolean,
	onlyEndaoment?: boolean,
) => {
	const {
		data: totalDonations,
		loading,
		error,
	} = useStatsQuery(
		fetchTotalDonationsUSD,
		{
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
			networkId: selectedNetworkId,
			onlyVerified,
			onlyEndaoment,
		},
		selectTotalDonations,
	);

	return { totalDonations, loading, error };
};

export default useTotalDonations;
