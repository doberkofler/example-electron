import {type ComponentChildren, type VNode} from 'preact';

type SplitPaneBottomProps = {
	children?: ComponentChildren;
};

export const SplitPaneBottom = ({children}: SplitPaneBottomProps): VNode => <div className="split-pane-bottom">{children}</div>;
