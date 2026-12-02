export interface IMonthlyData {
	totalPerMonthAndYear: {
		total: number;
		date: string;
	}[];
}

export interface IResFormat {
	total: number;
	// Null when the server could not produce the breakdown (a partial reply).
	totalPerMonthAndYear?: IMonthlyData['totalPerMonthAndYear'] | null;
}

export interface IFetchProjectsCount {
	data: {
		projectsPerDate: IResFormat;
	};
}

export interface IFetchDonorsCount {
	data: {
		totalDonorsCountPerDate: IResFormat;
	};
}

export interface IFetchNewDonorsCount {
	data: {
		newDonorsCountPerDate: {
			total: number;
		};
	};
}

export interface IFetchNewDonorsDonationTotalUsd {
	data: {
		newDonorsDonationTotalUsdPerDate: {
			total: number;
		};
	};
}

export interface IFetchDonationsCount {
	data: {
		totalDonationsNumberPerDate: IResFormat;
	};
}

export interface IDonationTokenStats {
	currency: string;
	uniqueDonorCount: number;
	currencyPercentage: number;
}

export interface IFetchDonationTokenStats {
	data: {
		getDonationStats: IDonationTokenStats[];
	};
}

export interface IFetchTotalDonationsUSD {
	data: {
		donationsTotalUsdPerDate: IResFormat;
	};
}

export interface IFetchTotalDonationsPerCategory {
	data: {
		totalDonationsPerCategory: ITotalDonationsPerCategory[];
	};
}

export interface ITotalDonationsPerCategory {
	title: string;
	totalUsd: number;
}

export interface IDonationBoxMetrics {
	totalDonationsToGiveth: number;
	totalUsdValueToGiveth: number;
	averagePercentageToGiveth: number;
}

export interface IVouchCountPerMonth {
	countWithComments: number;
	countWithoutComments: number;
	totalCount: number;
	date: string;
}

export interface IVouchCountInfo {
	total: number;
	totalWithComments: number;
	totalPerMonth: IVouchCountPerMonth[];
}

export interface IFetchVouchesCountRes {
	data: {
		getOrganisationVouchCountByDate: IVouchCountInfo;
	};
}

export interface IVouchCountByUser {
	totalCount: number;
	countWithComments: number;
	attestorId: string;
}

export interface IAttestorVouchesCountToSource {
	vouchCountByUser: IVouchCountByUser[];
	totalVouches: number;
	totalWithComments: number;
}

export interface IAttestorVouchesCountToSourceRes {
	data: {
		getOrganisationUserVouchCountBySource: IAttestorVouchesCountToSource;
	};
}
