import useStatsQuery from './useStatsQuery';
import { IDonationBoxMetrics } from '../types/gql';
import { formatDateToISO } from '../lib/helpers';
import { fetchDonationBoxMetrics } from '../gql/gqlDonations';

// All three figures are shown, so a reply missing any of them is not usable.
const selectDonationMetrics = (data: {
	donationMetrics?: Partial<IDonationBoxMetrics> | null;
}) => {
	const metrics = data.donationMetrics;
	return typeof metrics?.totalDonationsToGiveth === 'number' &&
		typeof metrics.totalUsdValueToGiveth === 'number' &&
		typeof metrics.averagePercentageToGiveth === 'number'
		? (metrics as IDonationBoxMetrics)
		: undefined;
};

const useDonationBoxMetrics = (fromDate: Date, toDate: Date) => {
	const {
		data: donationMetrics,
		loading,
		error,
	} = useStatsQuery(
		fetchDonationBoxMetrics,
		{
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
		},
		selectDonationMetrics,
	);

	return { donationMetrics, loading, error };
};

export default useDonationBoxMetrics;
