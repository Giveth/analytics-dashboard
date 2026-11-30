import { useEffect, useState } from 'react';
import { statsGQLRequest } from '../lib/requests';
import { fetchProjectsCount } from '../gql/gqlProjects';
import { IFetchProjectsCount, IResFormat } from '../types/gql';
import { formatDateToISO, showToastError } from '../lib/helpers';

const useProjectsCount = (
	fromDate: Date,
	toDate: Date,
	selectedNetworkId?: number,
	onlyVerified?: boolean,
	onlyListed?: boolean,
) => {
	const [projectsCount, setProjectsCount] = useState<IResFormat>();
	const [loading, setLoading] = useState<boolean>(true);

	useEffect(() => {
		// Set by the cleanup, so a reply to a superseded request is ignored.
		let stale = false;
		!loading && setLoading(true);
		const variables = {
			fromDate: formatDateToISO(fromDate),
			toDate: formatDateToISO(toDate),
			networkId: selectedNetworkId,
			onlyVerified: onlyVerified || false,
			onlyListed: onlyListed || false,
		};
		statsGQLRequest(fetchProjectsCount, variables)
			.then((res: IFetchProjectsCount) => {
				if (stale) return;
				setProjectsCount(res.data.projectsPerDate);
			})
			.catch(err => !stale && showToastError(err))
			.finally(() => !stale && setLoading(false));
		return () => {
			stale = true;
		};
	}, [fromDate, toDate, selectedNetworkId, onlyListed, onlyVerified]);

	return { projectsCount, loading };
};

export default useProjectsCount;
