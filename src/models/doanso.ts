


import { randomNumber } from '@/services/TienIch/doanso';

/**
 * Model Đoán Số
 * - Sinh số bí mật ngẫu nhiên
 * - Xử lý logic đoán số của người dùng
 */
export default {
  namespace: 'doanso',

  state: {
    // Số bí mật cần đoán
    secret: randomNumber(),

    // Số lần người dùng đã đoán
    attempts: 0,

    // Số lần đoán tối đa
    maxAttempts: 10,

    // Thông báo kết quả cho người chơi
    message: '',

    // Trạng thái kết thúc game
    gameOver: false,
  },

  reducers: {
    /**
     * Xử lý mỗi lần người dùng đoán số
     * @param payload - số người dùng nhập
     */
    guess(state: any, { payload }: any) {
      // Nếu game đã kết thúc thì không xử lý nữa
      if (state.gameOver) return state;

      const attempts = state.attempts + 1;
      let message = '';
      let gameOver = false;

      // So sánh số đoán với số bí mật
      if (payload < state.secret) {
        message = 'Bạn đoán quá thấp!';
      } else if (payload > state.secret) {
        message = 'Bạn đoán quá cao!';
      } else {
        message = '🎉 Chúc mừng! Bạn đã đoán đúng!';
        gameOver = true;
      }

      // Nếu vượt quá số lần đoán cho phép thì kết thúc game
      if (attempts >= state.maxAttempts && !gameOver) {
        message = `❌ Bạn đã thua! Số đúng là ${state.secret}`;
        gameOver = true;
      }

      return {
        ...state,
        attempts,
        message,
        gameOver,
      };
    },

    /**
     * Reset lại game Đoán Số
     */
    reset() {
      return {
        secret: randomNumber(),
        attempts: 0,
        maxAttempts: 10,
        message: '',
        gameOver: false,
      };
    },
  },
};


