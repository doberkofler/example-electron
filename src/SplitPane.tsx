import {type ComponentChildren, type VNode, toChildArray} from 'preact';
import {useCallback, useEffect, useMemo, useRef, useState} from 'preact/hooks';
import {SplitPaneContext, type SplitPaneContextValue} from './splitPaneContext.js';

type SplitPaneProps = {
	children: ComponentChildren;
};

export const SplitPane = ({children}: SplitPaneProps): VNode => {
	const [topHeight, setTopHeight] = useState<number | null>(null);
	const separatorYPositionRef = useRef<number | null>(null);
	const splitPaneRef = useRef<HTMLDivElement>(null);

	const onMouseDown = useCallback((event: MouseEvent): void => {
		separatorYPositionRef.current = event.clientY;
	}, []);

	const onMouseMove = useCallback(
		(event: MouseEvent): void => {
			if (separatorYPositionRef.current === null) {
				return;
			}

			const currentTopHeight = topHeight ?? 0;
			const newTopHeight = currentTopHeight + event.clientY - separatorYPositionRef.current;
			separatorYPositionRef.current = event.clientY;

			if (newTopHeight <= 0) {
				if (topHeight !== 0) {
					setTopHeight(0);
				}
				return;
			}

			const splitPaneHeight = splitPaneRef.current?.clientHeight ?? 0;
			if (newTopHeight >= splitPaneHeight) {
				if (topHeight !== splitPaneHeight) {
					setTopHeight(splitPaneHeight);
				}
				return;
			}

			setTopHeight(newTopHeight);
		},
		[topHeight],
	);

	const onMouseUp = useCallback((): void => {
		separatorYPositionRef.current = null;
	}, []);

	useEffect(() => {
		document.addEventListener('mousemove', onMouseMove);
		document.addEventListener('mouseup', onMouseUp);

		return (): void => {
			document.removeEventListener('mousemove', onMouseMove);
			document.removeEventListener('mouseup', onMouseUp);
		};
	}, [onMouseMove, onMouseUp]);

	const contextValue = useMemo<SplitPaneContextValue>(() => ({topHeight, setTopHeight}), [topHeight]);
	const [topChild, bottomChild] = toChildArray(children);

	return (
		<div className="split-pane" ref={splitPaneRef}>
			<SplitPaneContext.Provider value={contextValue}>
				{topChild}
				<div className="separator" onMouseDown={onMouseDown} />
				{bottomChild}
			</SplitPaneContext.Provider>
		</div>
	);
};
