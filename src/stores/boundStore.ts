import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { createExampleSlice, ExampleSlice } from "./Slices/ExampleSlice";

export type BoundState = ExampleSlice; // | otherslice1 | otherslice2

export const useBoundStore = create<BoundState>()(
	devtools((set, get, api) => ({
		...createExampleSlice(set, get, api) //add the rest of slices here by spread operator
	}))
);
