import useStatsQuery from './useStatsQuery';
import { IFetchNewDonorsDonationTotalUsd } from '../types/gql';
import { formatDateToISO } from '../lib/helpers';
import { fetchNewDonorsDonationTotalUsd } from '../gql/gqlDonors';

const selectNewDonorsDonationTotalUsd = (
	data: IFetchNewDonorsDonationTotalUsd['data'],
) => data.newDonorsDonationTotalUsdPerDate?.total;

const useNewDonorsDonationTotalUsd = (fromDate: Date, toDate: Date) => {
	const {
		data: newDonorsDonationTotalUsd,
		loading,
		error,
	} = useStatsQuery(
		fetchNewDonorsDonationTotalUsd,
		{
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
		},
		selectNewDonorsDonationTotalUsd,
	);

	return { newDonorsDonationTotalUsd, loading, error };
};

export default useNewDonorsDonationTotalUsd;
