// SplitPane.js

import {createRef, createContext, ComponentChildren, VNode} from 'preact';
import {useRef, useState, useEffect, useContext} from 'preact/hooks';

type SplitPaneProps = {
	children: Array<ComponentChildren>,
};

const splitPaneContext = createContext(undefined);

export  function SplitPane({children, ...props}: SplitPaneProps): VNode {
	const [topHeight, setTopHeight] = useState(null);
	const separatorYPosition = useRef(null);

	const splitPaneRef = createRef();

	const onMouseDown = (e: MouseEvent) => {
		separatorYPosition.current = e.clientY;
	};

	const onMouseMove = (e: MouseEvent) => {
		if (!separatorYPosition.current) {
			return;
		}

		const newTopHeight = topHeight + e.clientY - separatorYPosition.current;
		separatorYPosition.current = e.clientY;

		if (newTopHeight <= 0) {
			return topHeight !== 0 && setTopHeight(0);
		}

		const splitPaneHeight = splitPaneRef.current.clientHeight;

		if (newTopHeight >= splitPaneHeight) {
			return topHeight !== splitPaneHeight && setTopHeight(splitPaneHeight);
		}

		setTopHeight(newTopHeight);
	};

	const onMouseUp = () => {
		separatorYPosition.current = null;
	};

	useEffect(() => {
		document.addEventListener("mousemove", onMouseMove);
		document.addEventListener("mouseup", onMouseUp);

		return () => {
			document.removeEventListener("mousemove", onMouseMove);
			document.removeEventListener("mouseup", onMouseUp);
		};
	});

	return (
		<div {...props} className="split-pane" ref={splitPaneRef}>
			<splitPaneContext.Provider value={{topHeight, setTopHeight}}>
				{children[0]}
				<div className="separator" onMouseDown={onMouseDown} />
				{children[1]}
			</splitPaneContext.Provider>
		</div>
	);
}

export function SplitPaneTop(props: any): VNode {
	const topRef = createRef();
	const {topHeight, setTopHeight} = useContext(splitPaneContext);

	useEffect(() => {
		if (!topHeight) {
			setTopHeight(topRef.current.clientHeight);
			topRef.current.style.flex = "none";
			return;
		}

		topRef.current.style.height = `${topHeight}px`;
	}, [topHeight]);
  
	return <div {...props} className="split-pane-top" ref={topRef} />;
}

export function SplitPaneBottom(props: any): VNode {
	return <div {...props} className="split-pane-bottom" />;
}



