import useStatsQuery, { requireTotal } from './useStatsQuery';
import { IFetchDonorsCount } from '../types/gql';
import { formatDateToISO } from '../lib/helpers';
import { fetchDonorsCount } from '../gql/gqlDonors';

const selectDonorsCount = (data: IFetchDonorsCount['data']) =>
	requireTotal(data.totalDonorsCountPerDate);

const useDonorsCount = (
	fromDate: Date,
	toDate: Date,
	selectedNetworkId?: number,
	onlyEndaoment?: boolean,
) => {
	const {
		data: donorsCount,
		loading,
		error,
	} = useStatsQuery(
		fetchDonorsCount,
		{
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
			networkId: selectedNetworkId,
			onlyEndaoment,
		},
		selectDonorsCount,
	);

	return { donorsCount, loading, error };
};

export default useDonorsCount;
