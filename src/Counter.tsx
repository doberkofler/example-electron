import {type VNode} from 'preact';
import {useCallback, useState} from 'preact/hooks';

export const Counter = (): VNode => {
	const [value, setValue] = useState(0);
	const increment = useCallback(() => {
		setValue((current) => current + 1);
	}, []);

	return (
		<div>
			Counter: {value}
			<button type="button" onClick={increment}>
				Increment
			</button>
		</div>
	);
};
