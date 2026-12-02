// The Giveth platform tabs read giveth-v6-core. The "(legacy)" tabs read
// independent services: the SIWE auth microservice and DeVouch.
export const TABS = {
	DONATIONS: 'Donations',
	PROJECTS: 'Projects',
	MULTISIG: 'Multisig (legacy)',
	DONATION_BOX: 'Donation Box',
	VERIFICATION: 'Verification (legacy)',
} as const;

export type Tab = typeof TABS[keyof typeof TABS];
