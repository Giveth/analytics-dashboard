import React from 'react';
import ProjectsCount from './ProjectsCount';
import DonorsCount from './DonorsCount';
import TotalDonations from './TotalDonations';
import DonationsCount from './DonationsCount';
import NewDonorsCount from './NewDonorsCount';
import NewDonorsDonationTotalUsd from './NewDonorsDonationTotalUsd';
import DonationBoxMetrics from './DonationBoxMetrics';
import MultisigSessionsCount from './MultisigSessionsCount';
import DonationTokenStats from './DonationTokenStats';
import VerificationDashboard from './VerificationDashboard';
import { TABS, Tab } from './tabNames';

interface TabContentProps {
	activeTab: Tab;
}

const TabContent: React.FC<TabContentProps> = ({ activeTab }) => {
	return (
		<>
			{activeTab === TABS.DONATIONS && (
				<>
					<DonorsCount />
					<hr />
					<DonationsCount />
					<hr />
					<TotalDonations />
					<hr />
					<NewDonorsCount />
					<hr />
					<NewDonorsDonationTotalUsd />
					<hr />
					<DonationTokenStats />
				</>
			)}
			{activeTab === TABS.PROJECTS && <ProjectsCount />}
			{activeTab === TABS.MULTISIG && <MultisigSessionsCount />}
			{activeTab === TABS.DONATION_BOX && <DonationBoxMetrics />}
			{activeTab === TABS.VERIFICATION && <VerificationDashboard />}
		</>
	);
};

export default TabContent;
