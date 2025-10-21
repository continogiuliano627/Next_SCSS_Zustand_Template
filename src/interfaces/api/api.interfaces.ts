import { AxiosError } from "axios";

export interface ApiResponse<T> {
	data: T;
	status: number;
	message: string;
}

export type ApiError<T> = AxiosError<T>;

export interface ErrorResponse {
	message: string;
	error: string;
	statusCode: number;
}

export const UnknownError: ErrorResponse = {
	error: "UNKNOWN_ERROR",
	message: "UNKNOWN_ERROR",
	statusCode: 520
};
