/**
 * Model Todo List
 * - Quản lý danh sách công việc
 * - Lưu dữ liệu vào localStorage
 */
export default {
  namespace: 'todo',

  state: {
    // Danh sách công việc
    list: [],
  },

  reducers: {
    /**
     * Thêm công việc mới
     */
    addTodo(state: any, { payload }: any) {
      const newList = [...state.list, payload];

      // Lưu danh sách công việc vào localStorage
      localStorage.setItem('todos', JSON.stringify(newList));

      return {
        ...state,
        list: newList,
      };
    },

    /**
     * Xóa công việc theo index
     */
    removeTodo(state: any, { payload }: any) {
      const newList = state.list.filter((_: any, index: number) => index !== payload);

      // Cập nhật localStorage sau khi xóa
      localStorage.setItem('todos', JSON.stringify(newList));

      return {
        ...state,
        list: newList,
      };
    },

    /**
     * Load danh sách công việc từ localStorage khi mở trang
     */
    loadFromStorage() {
      const data = localStorage.getItem('todos');
      return {
        list: data ? JSON.parse(data) : [],
      };
    },
  },
};

