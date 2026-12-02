import styled from 'styled-components';
import React, { useState } from 'react';
import {
	H2,
	H4,
	H6,
	IconHelpFilled16,
	neutralColors,
	Subline,
} from '@giveth/ui-design-system';
import { Col, Row } from '../../styled-components/grid';
import Spinner from '../../Spinner';
import { StatsEmpty, StatsError } from '../../StatsStatus';
import useTotalDonations from '../../../hooks/useTotalDonations';
import useCategoryDonations from '../../../hooks/useCategoryDonations';
import CategoryChart from './charts/CategoryChart';
import {
	firstOfNextMonth,
	firstOfGiveth,
	thousandsSeparator,
} from '../../../lib/helpers';
import { IconWithTooltip } from '../../IconWithTooltip';
import { FlexCenter } from '../../styled-components/flex';
import TotalDonationsChart from './charts/TotalDonationsChart';
import CheckBox from '../../CheckBox';
import DatePicker from '../../DatePicker';
import NetworkSelect from '../../NetworkSelect';

const TotalDonations = () => {
	const [fromDate, setFromDate] = useState(firstOfGiveth());
	const [toDate, setToDate] = useState(firstOfNextMonth());
	const [selectedNetworkId, setSelectedNetworkId] = useState<number>();
	const [onlyVerified, setOnlyVerified] = useState(false);
	const [onlyEndaoment, setOnlyEndaoment] = useState<boolean>(false);
	const {
		totalDonations,
		loading: loadingTotal,
		error: totalError,
	} = useTotalDonations(
		fromDate,
		toDate,
		selectedNetworkId,
		onlyVerified,
		onlyEndaoment,
	);
	const {
		categoryDonations,
		loading: loadingCategories,
		error: categoriesError,
	} = useCategoryDonations(
		fromDate,
		toDate,
		selectedNetworkId,
		onlyVerified,
		onlyEndaoment,
	);

	const totalCategoryDonations = categoryDonations?.reduce(
		(i, j) => i + j.totalUsd,
		0,
	);

	const norCategoryDonations = categoryDonations?.map(i => {
		return {
			...i,
			totalUsd:
				(i.totalUsd * Number(totalDonations?.total || 0)) /
				(totalCategoryDonations || 1),
		};
	});

	const { total, totalPerMonthAndYear } = totalDonations || {};

	const handleNetworkChange = (
		event: React.ChangeEvent<HTMLSelectElement>,
	) => {
		const value =
			event.target.value === '' ? undefined : Number(event.target.value);
		setSelectedNetworkId(value);
	};

	return (
		<RowStyled>
			<Col md={4}>
				<FlexCenter gap='10px'>
					<H4>Total Donations ($)</H4>
					<IconWithTooltip
						icon={<IconHelpFilled16 />}
						direction={'top'}
					>
						<TooltipBody>
							Total sum of all donations value in USD during the
							selected timeframe.
						</TooltipBody>
					</IconWithTooltip>
				</FlexCenter>
			</Col>
			<Col md={4}>
				<div>
					From: <DatePicker date={fromDate} setDate={setFromDate} />
				</div>
				<br />
				<div>
					To: <DatePicker date={toDate} setDate={setToDate} />
				</div>
				<br />
				<NetworkSelect
					selectedNetwork={selectedNetworkId}
					onNetworkChange={handleNetworkChange}
				/>
				<br />
				<br />
				<CheckBox
					checked={onlyVerified}
					onChange={setOnlyVerified}
					label='To verified projects only'
				/>
				<br />
				<CheckBox
					checked={onlyEndaoment}
					onChange={setOnlyEndaoment}
					label='To endaoment projects only'
				/>
			</Col>
			<Col md={1} />
			<Col md={2}>
				<H6>Total (USD):</H6>
				{loadingTotal ? (
					<Spinner />
				) : totalError ? (
					<StatsError message={totalError} />
				) : (
					<H2>{thousandsSeparator(total?.toFixed(2))}</H2>
				)}
			</Col>
			{loadingTotal ? (
				<Spinner />
			) : totalError ? null : totalPerMonthAndYear ? (
				<TotalDonationsChart
					totalPerMonthAndYear={totalPerMonthAndYear}
				/>
			) : (
				<StatsError message='the monthly breakdown was not returned' />
			)}
			{/* The categories are scaled to the total, so the chart needs both
			    results, and both for the filters selected now. */}
			{loadingTotal || loadingCategories ? (
				<Spinner />
			) : !totalDonations || !categoryDonations ? (
				<StatsError message={categoriesError || totalError} />
			) : categoryDonations.length === 0 ? (
				<StatsEmpty />
			) : (
				<CategoryChart categoryDonations={norCategoryDonations} />
			)}
		</RowStyled>
	);
};

const TooltipBody = styled(Subline)`
	color: ${neutralColors.gray[100]};
	width: 270px;
`;

const RowStyled = styled(Row)`
	margin-top: 40px;
	align-items: center;
	margin-bottom: 40px;
`;

export default TotalDonations;
