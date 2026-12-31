import {type VNode} from 'preact';
import {Counter} from './Counter.js';
import {SplitPane} from './SplitPane.js';
import {SplitPaneBottom} from './SplitPaneBottom.js';
import {SplitPaneTop} from './SplitPaneTop.js';

export const App = (): VNode => (
	<div>
		<SplitPane>
			<SplitPaneTop>
				<Counter />
			</SplitPaneTop>
			<SplitPaneBottom />
		</SplitPane>
	</div>
);
