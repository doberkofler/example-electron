import {type ComponentChildren, type VNode} from 'preact';
import {useEffect, useRef} from 'preact/hooks';
import {useSplitPaneContext} from './splitPaneContext.js';

type SplitPaneTopProps = {
	children?: ComponentChildren;
};

export const SplitPaneTop = ({children}: SplitPaneTopProps): VNode => {
	const topRef = useRef<HTMLDivElement>(null);
	const {topHeight, setTopHeight} = useSplitPaneContext();

	useEffect(() => {
		const element = topRef.current;
		if (element === null) {
			return;
		}
		if (topHeight === null) {
			setTopHeight(element.clientHeight);
			element.style.flex = 'none';
			return;
		}
		element.style.height = `${topHeight}px`;
	}, [topHeight, setTopHeight]);

	return (
		<div className="split-pane-top" ref={topRef}>
			{children}
		</div>
	);
};
