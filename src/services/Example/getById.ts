import { Example } from "@/interfaces/ExampleStore.interface";
import { ApiError, ErrorResponse } from "@/interfaces/api/api.interfaces";
import axiosClient from "../axiosClient";
import { parseAxiosError } from "../AxiosUtils";

export const AxiosGetPayTypeById = async (
	id: string
): Promise<[Example | null, ApiError<ErrorResponse> | null]> => {
	try {
		const response = await axiosClient.get<Example>(`/route/${id}`);
		return [response.data, null];
	} catch (error) {
		console.error("Error en la solicitud GET Example BY ID:", error);
		return [null, parseAxiosError(error)];
	}
};
