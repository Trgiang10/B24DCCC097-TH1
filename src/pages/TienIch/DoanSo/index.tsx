import React, { useState } from 'react';
import { connect } from 'umi';
import { InputNumber, Button, Alert } from 'antd';

const DoanSo = ({ dispatch, doanso }: any) => {
  const [value, setValue] = useState<number | null>(null);

  const guess = () => {
    if (value === null) return;
    dispatch({
      type: 'doanso/guess',
      payload: value,
    });
  };

  const reset = () => {
    dispatch({
      type: 'doanso/reset',
    });
    setValue(null);
  };

  return (
    <div style={{ padding: 24, maxWidth: 400 }}>
      <h2>🎯 Trò chơi đoán số</h2>

      <p>Hệ thống đã sinh một số từ <b>1 đến 100</b>. Bạn có <b>10 lượt</b> để đoán.</p>

      <InputNumber
        min={1}
        max={100}
        value={value}
        onChange={setValue}
        style={{ width: '100%', marginBottom: 12 }}
      />

      <div style={{ display: 'flex', gap: 8 }}>
        <Button type="primary" onClick={guess}>
          Đoán
        </Button>
        <Button onClick={reset}>
          Chơi lại
        </Button>
      </div>

      {doanso.message && (
        <Alert
          style={{ marginTop: 16 }}
          message={doanso.message}
          type={doanso.gameOver ? 'success' : 'info'}
        />
      )}

      <p style={{ marginTop: 12 }}>
        Lượt đã dùng: {doanso.attempts} / {doanso.maxAttempts}
      </p>
    </div>
  );
};

export default connect(({ doanso }: any) => ({
  doanso,
}))(DoanSo);


