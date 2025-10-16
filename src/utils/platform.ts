// 為了讓代碼在 Web 和 Native 平台上都能運行
// 我們需要實現一些平台特定的兼容代碼

export const Platform = {
  OS: 'web',
  select: (options: { web?: any; native?: any }) => options.web || options.native,
};

export const Dimensions = {
  get: (dimension: 'window' | 'screen') => {
    if (typeof window !== 'undefined') {
      return {
        width: window.innerWidth,
        height: window.innerHeight,
        scale: 1,
        fontScale: 1,
      };
    }
    return {
      width: 0,
      height: 0,
      scale: 1,
      fontScale: 1,
    };
  },
};

// Web 平台的觸摸事件類型
export interface TouchEvent {
  nativeEvent: {
    contentOffset: {
      x: number;
      y: number;
    };
  };
}