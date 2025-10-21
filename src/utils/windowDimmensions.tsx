import { useEffect, useState } from "react";

export const useWindowHeight = () => {
	const [windowHeight, setWindowHeight] = useState<number | null>(null);

	useEffect(() => {
		if (typeof window !== "undefined") {
			const handleResize = () => setWindowHeight(window.innerHeight);
			handleResize();
			window.addEventListener("resize", handleResize);
			return () => window.removeEventListener("resize", handleResize);
		}
		return;
	}, []);

	return windowHeight;
};
export const useWindowWidth = () => {
	const [windowWidth, setWindowWidth] = useState<number | null>(null);

	useEffect(() => {
		if (typeof window !== "undefined") {
			const handleResize = () => setWindowWidth(window.innerWidth);
			handleResize();
			window.addEventListener("resize", handleResize);
			return () => window.removeEventListener("resize", handleResize);
		}
		return;
	}, []);

	return windowWidth;
};
