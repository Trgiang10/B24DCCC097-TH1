import { Button, Input } from 'antd';
import { useDispatch, useSelector } from 'umi';
import { useState } from 'react';

/**
 * Component Đoán Số
 * - Người dùng nhập số để đoán
 * - Hiển thị kết quả đúng / cao / thấp
 * - Giới hạn số lần đoán
 */
const DoanSoPage = () => {
  const dispatch = useDispatch();

  // Lấy state từ model doanso
  const { attempts, maxAttempts, message, gameOver } = useSelector(
    (state: any) => state.doanso,
  );

  // State lưu số người dùng nhập
  const [value, setValue] = useState<number | undefined>();

  /**
   * Gửi số đoán lên model xử lý
   */
  const handleGuess = () => {
    if (value === undefined) return;

    dispatch({
      type: 'doanso/guess',
      payload: value,
    });

    setValue(undefined);
  };

  /**
   * Reset lại game Đoán Số
   */
  const handleReset = () => {
    dispatch({
      type: 'doanso/reset',
    });
  };

  return (
    <>
      <h2>Trò chơi Đoán Số</h2>

      <p>
        Số lần đoán: {attempts} / {maxAttempts}
      </p>

      <Input
        type="number"
        placeholder="Nhập số bạn đoán..."
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        style={{ width: 200, marginRight: 8 }}
        disabled={gameOver}
      />

      <Button type="primary" onClick={handleGuess} disabled={gameOver}>
        Đoán
      </Button>

      <Button style={{ marginLeft: 8 }} onClick={handleReset}>
        Chơi lại
      </Button>

      {/* Hiển thị thông báo kết quả */}
      {message && (
        <p style={{ marginTop: 16, fontWeight: 'bold' }}>
          {message}
        </p>
      )}
    </>
  );
};

export default DoanSoPage;
