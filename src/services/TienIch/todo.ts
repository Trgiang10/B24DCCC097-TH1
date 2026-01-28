const KEY = 'todo-list';

export function getTodoList() {
  return JSON.parse(localStorage.getItem(KEY) || '[]');
}

export function saveTodoList(list: string[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
}
