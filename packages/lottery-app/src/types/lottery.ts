// 定义奖品接口
export interface Prize {
  name: string;
  weight: number;
}

// 定义抽奖模态框属性接口
export interface LotteryModalProps {
  prize: string;
  onClose: () => void;
}