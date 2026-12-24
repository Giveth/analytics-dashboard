import '../styles/globals.css';
import Highcharts from 'highcharts';
import { Toaster } from 'react-hot-toast';
import { isSSR } from '../src/lib/helpers';
import type { AppProps } from 'next/app';

export default function App({ Component, pageProps }: AppProps) {
	if (!isSSR()) {
		Highcharts?.setOptions({
			// Highcharts 11 changed its default colours. Keep the previous ones,
			// which the verification charts also set by hand.
			colors: [
				'#7cb5ec',
				'#434348',
				'#90ed7d',
				'#f7a35c',
				'#8085e9',
				'#f15c80',
				'#e4d354',
				'#2b908f',
				'#f45b5b',
				'#91e8e1',
			],
			credits: {
				enabled: false,
			},
			lang: {
				thousandsSep: ',',
			},
		});
	}
	return (
		<>
			<Component {...pageProps} />
			<Toaster containerStyle={{ top: '30px' }} />
		</>
	);
}
