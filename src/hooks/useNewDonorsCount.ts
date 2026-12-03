import useStatsQuery from './useStatsQuery';
import { IFetchNewDonorsCount } from '../types/gql';
import { formatDateToISO } from '../lib/helpers';
import { fetchNewDonorsCount } from '../gql/gqlDonors';

const selectNewDonorsCount = (data: IFetchNewDonorsCount['data']) =>
	data.newDonorsCountPerDate?.total;

const useNewDonorsCount = (fromDate: Date, toDate: Date) => {
	const {
		data: newDonorsCount,
		loading,
		error,
	} = useStatsQuery(
		fetchNewDonorsCount,
		{
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
		},
		selectNewDonorsCount,
	);

	return { newDonorsCount, loading, error };
};

export default useNewDonorsCount;
