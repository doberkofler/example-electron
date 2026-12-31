import {createContext} from 'preact';
import {type Dispatch, type StateUpdater, useContext} from 'preact/hooks';

export type SplitPaneContextValue = {
	topHeight: number | null;
	setTopHeight: Dispatch<StateUpdater<number | null>>;
};

export const SplitPaneContext = createContext<SplitPaneContextValue | null>(null);

export const useSplitPaneContext = (): SplitPaneContextValue => {
	const context = useContext(SplitPaneContext);
	if (context === null) {
		throw new Error('SplitPane components must be used inside SplitPane');
	}
	return context;
};
