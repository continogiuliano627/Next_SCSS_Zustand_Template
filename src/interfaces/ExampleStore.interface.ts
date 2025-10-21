import { CommonInitialState } from "./CommonInterface";

export interface Example {
	id: string;
	name: string;
}

export interface CreateExample {
	name: string;
}

export interface ExampleState extends CommonInitialState {
	Example: Example | null;
}
