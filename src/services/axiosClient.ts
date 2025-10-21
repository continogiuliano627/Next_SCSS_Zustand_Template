import { eventHandler } from "@/utils/eventHandler";
import axios, { AxiosError, AxiosInstance } from "axios";
import Cookie from "js-cookie";
const publicURL = process.env.NEXT_PUBLIC_API_URL || "nada";
const axiosClient: AxiosInstance = axios.create({
	baseURL: publicURL,
	withCredentials: false
});
const commonHeaders = {
	"Content-Type": "application/json",
	Accept: "application/json"
};
const tokenAuth = Cookie.get("auth_token");
axiosClient.defaults.headers.common = commonHeaders;
axiosClient.defaults.headers.common.Authorization = tokenAuth ? `Bearer ${tokenAuth}` : "";
Object.assign(axiosClient.defaults.headers.common);

const pendingRequests: Record<string, boolean> = {};

const generateRequestKey = (url: string, data: unknown) => {
	const newConfigKey = `${url}-${JSON.stringify(
		data ? (typeof data === "string" ? JSON.parse(data) : data) : "none"
	)}`;
	return newConfigKey;
};

axiosClient.interceptors.request.use(
	(config) => {
		const requestKey = generateRequestKey(config.url || "", config.data);

		if (pendingRequests[requestKey]) return Promise.reject("Solicitud duplicada");

		pendingRequests[requestKey] = true;

		eventHandler.add("AXIOS_REQUEST_EVENT", {
			status: "OTHER",
			message: config.url || "",
			data: true
		});

		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);

axiosClient.interceptors.response.use(
	(response) => {
		/* if (response.config.url === '/auth/login') {
            const dataResponse = response.data as login_return
            const token = dataResponse.auth_token.auth_token
            axiosClient.defaults.headers.common.Authorization = `Bearer ${token}`
            Object.assign(axiosClient.defaults.headers.common)
        } */

		const requestKey = generateRequestKey(response.config.url || "", response.config.data);

		delete pendingRequests[requestKey];
		eventHandler.add("AXIOS_REQUEST_EVENT", {
			status: "OTHER",
			message: response.config.url || "",
			data: false
		});
		return response;
	},
	(error: AxiosError) => {
		const requestKey = generateRequestKey(error.config?.url || "", error.config?.data);

		delete pendingRequests[requestKey];

		eventHandler.add("AXIOS_REQUEST_EVENT", {
			status: "OTHER",
			message: error.config?.url || "",
			data: false
		});
		if (error.status !== 404) console.error("axios error: ", error);
		return Promise.reject(error);
	}
);

export default axiosClient;
