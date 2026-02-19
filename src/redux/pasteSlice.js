import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  pastes: JSON.parse(localStorage.getItem("pastes")) || [],
};

export const pasteSlice = createSlice({
  name: "paste",
  initialState,
  reducers: {

    /* -------- ADD -------- */
    addToPastes: (state, action) => {
      const newPaste = {
        id: Date.now().toString(),
        title: action.payload.title,
        content: action.payload.content,
        createdAt: new Date().toLocaleString(),
      };

      state.pastes.push(newPaste);
    },

    /* -------- UPDATE -------- */
    updateToPastes: (state, action) => {
      const { id, title, content } = action.payload;

      const index = state.pastes.findIndex(
        (item) => item.id === id
      );

      if (index !== -1) {
        state.pastes[index] = {
          ...state.pastes[index],
          title,
          content,
        };
      }
    },

    /* -------- DELETE -------- */
    removeFromPastes: (state, action) => {
      state.pastes = state.pastes.filter(
        (item) => item.id !== action.payload
      );
    },

    /* -------- RESET -------- */
    resetAllPastes: (state) => {
      state.pastes = [];
    },
  },
});

export const {
  addToPastes,
  updateToPastes,
  removeFromPastes,
  resetAllPastes,
} = pasteSlice.actions;

export default pasteSlice.reducer;
