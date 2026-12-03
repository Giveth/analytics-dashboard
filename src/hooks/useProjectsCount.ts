import useStatsQuery, { requireTotal } from './useStatsQuery';
import { IFetchProjectsCount } from '../types/gql';
import { formatDateToISO } from '../lib/helpers';
import { fetchProjectsCount } from '../gql/gqlProjects';

const selectProjectsCount = (data: IFetchProjectsCount['data']) =>
	requireTotal(data.projectsPerDate);

const useProjectsCount = (
	fromDate: Date,
	toDate: Date,
	selectedNetworkId?: number,
	onlyVerified?: boolean,
	onlyListed?: boolean,
) => {
	const {
		data: projectsCount,
		loading,
		error,
	} = useStatsQuery(
		fetchProjectsCount,
		{
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
			networkId: selectedNetworkId,
			onlyVerified: onlyVerified || false,
			onlyListed: onlyListed || false,
		},
		selectProjectsCount,
	);

	return { projectsCount, loading, error };
};

export default useProjectsCount;
