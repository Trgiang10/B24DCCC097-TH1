import React, { useState } from 'react';
import { connect } from 'umi';
import { Input, Button, List } from 'antd';

const Todo = ({ dispatch, list }: any) => {
  const [value, setValue] = useState('');

  const addTodo = () => {
    if (!value) return;
    dispatch({
      type: 'todo/add',
      payload: value,
    });
    setValue('');
  };

  const removeTodo = (index: number) => {
    dispatch({
      type: 'todo/remove',
      payload: index,
    });
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Todo List</h2>

      <Input
        placeholder="Nhập công việc..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{ width: 300, marginRight: 8 }}
      />
      <Button type="primary" onClick={addTodo}>
        Thêm
      </Button>

      <List
        style={{ marginTop: 16, width: 400 }}
        bordered
        dataSource={list}
        renderItem={(item, index) => (
          <List.Item
            actions={[
              <a key="delete" onClick={() => removeTodo(index)}>
                Xóa
              </a>,
            ]}
          >
            {item}
          </List.Item>
        )}
      />
    </div>
  );
};

export default connect(({ todo }: any) => ({
  list: todo.list,
}))(Todo);
