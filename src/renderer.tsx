import {render} from 'preact';
import {useState, useCallback} from 'preact/hooks';

import {SplitPane, SplitPaneTop, SplitPaneBottom} from './SplitPane';

function Counter() {
	const [value, setValue] = useState(0);
	const increment = useCallback(() => {
		setValue(value + 1);
	}, [value]);
  
	return (
		<div>
			Counter: {value}
			<button onClick={increment}>Increment</button>
		</div>
	);
}

const App = () => {
	return (
		<div>
			<SplitPane>
				<SplitPaneTop>
					<Counter />
				</SplitPaneTop>
				<SplitPaneBottom />
			</SplitPane>
		</div>
	);
}

window.addEventListener('DOMContentLoaded', () => {
	render(<App />, document.body);
});
