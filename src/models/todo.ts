import { getTodoList, saveTodoList } from '@/services/TienIch/todo';

export default {
  namespace: 'todo',

  state: {
    list: getTodoList(),
  },

  reducers: {
    add(state: any, { payload }: any) {
      const list = [...state.list, payload];
      saveTodoList(list);
      return { ...state, list };
    },

    remove(state: any, { payload }: any) {
      const list = state.list.filter((_: any, i: number) => i !== payload);
      saveTodoList(list);
      return { ...state, list };
    },
  },
};
