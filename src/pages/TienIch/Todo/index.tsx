import { Button, Input, List } from 'antd';
import { useDispatch, useSelector } from 'umi';
import { useEffect, useState } from 'react';

/**
 * Component Todo List
 * - Cho phép thêm và xóa công việc
 * - Dữ liệu được lưu vào localStorage
 */
const TodoPage = () => {
  const dispatch = useDispatch();
  const todos = useSelector((state: any) => state.todo.list);

  // State lưu nội dung input
  const [text, setText] = useState('');

  /**
   * Load danh sách công việc từ localStorage khi component mount
   */
  useEffect(() => {
    dispatch({ type: 'todo/loadFromStorage' });
  }, []);

  /**
   * Thêm công việc mới
   */
  const handleAdd = () => {
    if (!text.trim()) return;

    dispatch({
      type: 'todo/addTodo',
      payload: text,
    });

    setText('');
  };

  /**
   * Xóa công việc theo index
   */
  const handleDelete = (index: number) => {
    dispatch({
      type: 'todo/removeTodo',
      payload: index,
    });
  };

  return (
    <>
      <h2>Todo List</h2>

      <Input
        placeholder="Nhập công việc..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: 300, marginRight: 8 }}
      />

      <Button type="primary" onClick={handleAdd}>
        Thêm
      </Button>

      <List
        style={{ marginTop: 20, width: 400 }}
        bordered
        dataSource={todos}
        renderItem={(item: string, index: number) => (
          <List.Item
            actions={[
              <Button danger onClick={() => handleDelete(index)}>
                Xóa
              </Button>,
            ]}
          >
            {item}
          </List.Item>
        )}
      />
    </>
  );
};

export default TodoPage;
