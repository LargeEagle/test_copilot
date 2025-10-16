# 元件系統更新與跨平台開發說明

## 1. UI 系統遷移

### 完成的更改
- 從 Chakra UI 遷移到 styled-components
- 建立跨平台通用元件庫
- 實現響應式設計系統
- 優化觸控支援

### 元件庫結構
```
src/
  ├── components/
  │   ├── ui/            # 基礎 UI 元件
  │   │   ├── index.ts   # 元件導出
  │   │   ├── theme.ts   # 主題定義
  │   │   └── types.ts   # 類型定義
  │   ├── Carousel.tsx   # 跨平台輪播元件
  │   └── ProductCard.tsx # 跨平台商品卡片
  └── utils/
      └── platform.ts    # 平台相容層
```

### 新元件特性

#### Carousel 元件
- 跨平台手勢支援
- 自適應佈局
- 平台特定優化
- 可訪問性支援 (ARIA 標籤支援)
- 自定義主題整合
- CSS-in-JS 樣式隔離
- Transient Props ($prefix) 最佳實踐
- 無障礙鍵盤導航
- 自動播放控制
- 觸控手勢優化

#### ProductCard 元件
- 響應式設計
- 觸控反饋
- 平台特定動畫
- 圖片優化處理

## 2. 開發指南

### 使用新元件
```typescript
import { Carousel } from '../components/Carousel';
import { theme } from '../components/ui';

// 使用範例
const MyComponent = () => (
  <Carousel 
    items={items}
    height={400}
    autoPlay={true}
    showIndicators={true}
    // 在 Web 端顯示箭頭導航
    showArrows={Platform.OS === 'web'}
  />
);
```

### 主題使用
```typescript
import { ThemeProvider } from 'styled-components';
import { theme } from '../components/ui';

const App = () => (
  <ThemeProvider theme={theme}>
    {/* 應用內容 */}
  </ThemeProvider>
);
```

## 3. 最佳實踐

### 跨平台開發
- 使用平台特定代碼時，通過 platform.ts 進行抽象
- 設計時考慮觸控優先
- 使用相對單位進行佈局
- 確保所有互動都有適當的視覺反饋

### 性能優化
- 使用 React.memo() 優化重渲染
- 實現虛擬列表以處理長列表
- 優化圖片加載
- 使用 useCallback 和 useMemo 優化效能

### 無障礙支援
- 提供適當的 ARIA 標籤
- 確保鍵盤導航可用
- 保持足夠的對比度
- 支援螢幕閱讀器

## 4. 注意事項

### 已知限制
- 某些動畫效果在不同平台上可能有差異
- Web 端特定功能在移動端可能不可用
- 需要針對不同平台進行特定優化

### 待辦事項
- 完善單元測試覆蓋
- 添加更多動畫效果
- 優化移動端效能
- 增加更多跨平台元件

## 5. 文檔維護提醒

在進行以下操作時，需要更新相關文檔：
- 添加新元件
- 修改現有元件 API
- 更改主題系統
- 添加新的平台特定功能
- 發現新的限制或問題
- 優化性能或可訪問性

### 文檔位置
- 元件文檔: `/docs/components/`
- API 文檔: `/docs/api/`
- 開發指南: `/docs/guides/`
- 更新日誌: `/CHANGELOG.md`