import { ApiError, ErrorResponse } from "@/interfaces/api/api.interfaces";
import axios from "axios";

export const parseError = (_error: ApiError<ErrorResponse>): ErrorResponse => {
	const errorResponse: ErrorResponse = _error.response?.data || {
		message: "Unknown error",
		error: "UnknownError",
		statusCode: 500
	};
	return errorResponse;
};

export const parseAxiosError = (_error: unknown): ApiError<ErrorResponse> => {
	if (axios.isAxiosError(_error)) {
		const apiError: ApiError<ErrorResponse> | null = {
			..._error,
			response: _error.response || undefined
		};
		return apiError;
	}
	throw _error;
};
