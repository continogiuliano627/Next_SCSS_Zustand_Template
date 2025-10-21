import { Example, CreateExample, ExampleState } from "@/interfaces/ExampleStore.interface";
import { eventHandler } from "@/utils/eventHandler";
import { StateCreator } from "zustand";

const INITIAL_STATE: ExampleState = {
	status: "idle",
	Example: null
};

export interface ExampleSlice extends ExampleState {
	// sets
	setExample: (e: Example) => void;

	// gets
	getExampleById: (val: string) => Example | null;
	getExampleByName: (val: string) => Example | null;
	// post/patchs
	createExample: (e: CreateExample) => void;
	updateExample: (e: Example) => void;

	//clear
	clearExample: () => void;
	clearExampleState: () => void;
}

export const createExampleSlice: StateCreator<ExampleSlice, [], [], ExampleSlice> = (set, get) => ({
	...INITIAL_STATE,

	// sets
	setExample: (val: Example) => {
		set((state) => ({
			...state,
			Example: val
		}));
		eventHandler.add("setExample", {
			data: val,
			message: "MessageSetted",
			status: "SUCCESS"
		});
	},
	// gets
	getExampleById: (val): Example | null => {
		const found = get().Example;
		if (found?.id === val) return found;
		return null;
	},
	getExampleByName: (val): Example | null => {
		const found = get().Example;
		if (found?.name === val) return found;
		return null;
	},

	// posts
	createExample: (e: CreateExample) => {
		//this is supposed to be an axios request
		set((state) => ({
			...state,
			Example: {
				id: "id",
				name: e.name
			}
		}));
		return;
	},
	// patchs
	updateExample: () => {
		//this is supposed to be an axios request
		return;
	},

	// clear
	clearExample: () =>
		set({
			Example: null
		}),
	clearExampleState: () => set(INITIAL_STATE)
});
