'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('light');

  // 初始化時從 localStorage 中獲取主題，或設置默認主題
  useEffect(() => {
    // 檢查瀏覽器支援的主題偏好
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // 嘗試從 localStorage 獲取先前設置的主題
    const storedTheme = localStorage.getItem('theme') as Theme | null;
    
    // 設置主題優先級：localStorage > 瀏覽器偏好 > 默認 light
    const initialTheme = storedTheme || (prefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
    
    // 應用主題到 HTML 元素
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // 切換主題
  const toggleTheme = () => {
    setTheme((prevTheme) => {
      const newTheme = prevTheme === 'light' ? 'dark' : 'light';
      
      // 儲存到 localStorage
      localStorage.setItem('theme', newTheme);
      
      // 更新 HTML 類別
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      return newTheme;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 自定義鉤子，方便取用主題上下文
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}; 