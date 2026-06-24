import { create } from 'zustand';

export const useStore = create((set) => ({
  user: {
    name: '',
    username: '',
    email: '',
    mobile: '',
  },
  categories: [],
  notes: localStorage.getItem('super_app_notes') || '',
  isRegistered: false,
  hasCategoriesSelected: false,

  setUser: (userData) => set({ user: userData, isRegistered: true }),

  setCategories: (categoryArray) =>
    set({ categories: categoryArray, hasCategoriesSelected: categoryArray.length >= 3 }),

  setNotes: (noteText) => {
    localStorage.setItem('super_app_notes', noteText);
    set({ notes: noteText });
  },

  resetStore: () => {
    localStorage.removeItem('super_app_notes');
    set({
      user: { name: '', username: '', email: '', mobile: '' },
      categories: [],
      notes: '',
      isRegistered: false,
      hasCategoriesSelected: false,
    });
  },
}));
