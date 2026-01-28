import { randomNumber } from '../services/TienIch/doanso';


export default {
  namespace: 'doanso',

  state: {
    secret: randomNumber(),
    attempts: 0,
    maxAttempts: 10,
    message: '',
    gameOver: false,
  },

  reducers: {
    guess(state: any, { payload }: any) {
      if (state.gameOver) return state;

      const attempts = state.attempts + 1;
      let message = '';
      let gameOver = false;

      if (payload < state.secret) {
        message = 'Bạn đoán quá thấp!';
      } else if (payload > state.secret) {
        message = 'Bạn đoán quá cao!';
      } else {
        message = '🎉 Chúc mừng! Bạn đã đoán đúng!';
        gameOver = true;
      }

      if (attempts >= state.maxAttempts && !gameOver) {
        message = `❌ Bạn đã hết lượt! Số đúng là ${state.secret}`;
        gameOver = true;
      }

      return {
        ...state,
        attempts,
        message,
        gameOver,
      };
    },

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


