import Cookies from "js-cookie";
export const saveToken = (name: string, token: string): string => {
	Cookies.set(name, token);
	return Cookies.get(name) || "no_token";
};

export const closeSession = () => {
	const cookies = Object.keys(Cookies.get());
	for (const c of cookies) {
		if (c.includes("token")) Cookies.remove(c);
	}
};
