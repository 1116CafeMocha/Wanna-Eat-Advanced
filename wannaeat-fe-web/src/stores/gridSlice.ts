import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "./store.ts";

export type Item = {
  itemId: string;
  itemType: string;
  x: number;
  y: number;
  tableId?: number;
  assignedSeats?: number;
  floor?: number;

  label?: string;
  icon?: React.FC<React.SVGProps<SVGSVGElement>>;
};

type GridState = {
  itemsByFloor: Record<number, Item[]>;
  gridStatusByFloor: Record<number, Record<string, string>>;
};

const initialState: GridState = {
  itemsByFloor: {},
  gridStatusByFloor: {},
};

const gridSlice = createSlice({
  name: "grid",
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<{ floor: number; item: Item }>) => {
      const { floor, item } = action.payload;
      const isTableItem =
        item.itemType === "SQUARE" || item.itemType === "ROUNDED";

      console.log("floor: ", floor, "item: ", item);

      state.itemsByFloor[floor] = [
        ...(state.itemsByFloor[floor] || []),
        {
          ...item,
          itemType: item.itemType,
          ...(isTableItem && {
            tableId: item.tableId || 0,
            assignedSeats: item.assignedSeats || 1,
          }),
        },
      ];

      if (!state.gridStatusByFloor[floor]) {
        state.gridStatusByFloor[floor] = {};
      }
      state.gridStatusByFloor[floor][`${item.x},${item.y}`] = String(
        item.itemId
      );
    },
    updateItem: (
      state,
      action: PayloadAction<{
        floor: number;
        itemId: string;
        newData: Partial<Item>;
      }>
    ) => {
      const { floor, itemId, newData } = action.payload;
      state.itemsByFloor[floor] = state.itemsByFloor[floor].map((item) =>
        item.itemId === itemId ? { ...item, ...newData } : item
      );
    },
    removeItem: (
      state,
      action: PayloadAction<{ floor: number; itemId: string }>
    ) => {
      const { floor, itemId } = action.payload;
      state.itemsByFloor[floor] = state.itemsByFloor[floor].filter(
        (item) => item.itemId !== itemId
      );
      state.gridStatusByFloor[floor] = Object.fromEntries(
        Object.entries(state.gridStatusByFloor[floor] || {}).filter(
          ([, value]) => value !== itemId
        )
      );
    },
    updateItemPosition: (
      state,
      action: PayloadAction<{
        floor: number;
        itemId: string | number;
        newX: number;
        newY: number;
      }>
    ) => {
      const { floor, itemId, newX, newY } = action.payload;
      const item = state.itemsByFloor[floor].find(
        (item) => item.itemId === itemId
      );

      if (item) {
        delete state.gridStatusByFloor[floor][`${item.x},${item.y}`];
        item.x = newX;
        item.y = newY;
        state.gridStatusByFloor[floor][`${newX},${newY}`] = String(itemId);
      }
    },
    setItemsByFloor: (
      state,
      action: PayloadAction<{ floor: number; items: Item[] }>
    ) => {
      const { floor, items } = action.payload;
      state.itemsByFloor[floor] = items;
    },
    clearItemsByFloor: (state, action: PayloadAction<number>) => {
      const floor = action.payload;
      state.itemsByFloor[floor] = [];
      state.gridStatusByFloor[floor] = {};
    },
  },
});

export const {
  addItem,
  updateItem,
  removeItem,
  updateItemPosition,
  setItemsByFloor,
  clearItemsByFloor,
} = gridSlice.actions;

export default gridSlice.reducer;

export const isCellOccupied = (
  state: RootState,
  floor: number,
  x: number,
  y: number
) => {
  const gridStatus = state.grid.gridStatusByFloor[floor];
  return !!gridStatus && !!gridStatus[`${x},${y}`];
};
