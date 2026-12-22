import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Pillar = "build" | "orchestrate" | "connect" | "operate";

interface WorkspaceState {
  activePillar: Pillar;
  environment: string;
}

const initialState: WorkspaceState = {
  activePillar: "orchestrate",
  environment: "dev",
};

const workspaceSlice = createSlice({
  name: "workspace",
  initialState,
  reducers: {
    setActivePillar(state, action: PayloadAction<Pillar>) {
      state.activePillar = action.payload;
    },
    setEnvironment(state, action: PayloadAction<string>) {
      state.environment = action.payload;
    },
  },
});

export const { setActivePillar, setEnvironment } = workspaceSlice.actions;
export const workspaceReducer = workspaceSlice.reducer;
