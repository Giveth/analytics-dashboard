import styled from 'styled-components';
import { neutralColors, semanticColors } from '@giveth/ui-design-system';

// Shown in place of a statistic whose request failed, so that a failure is
// never mistaken for a zero or for the previous filter's value.
export const StatsError = ({ message }: { message?: string }) => (
	<ErrorText role='alert'>Unable to load data: {message}</ErrorText>
);

// A successful reply with nothing in it, for charts that would otherwise
// render as a blank area.
export const StatsEmpty = () => (
	<EmptyText>No data for the selected filters.</EmptyText>
);

const ErrorText = styled.div`
	color: ${semanticColors.punch[500]};
	padding: 16px 0;
	text-align: center;
	width: 100%;
	overflow-wrap: anywhere;
`;

const EmptyText = styled.div`
	color: ${neutralColors.gray[700]};
	padding: 16px 0;
	text-align: center;
	width: 100%;
`;
