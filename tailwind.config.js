/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,html}", // حسب بنية مشروعك
  ],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#ffffff',
      black: '#000000',

      // 🎨 ألوان مخصصة بناءً على الشعار
      primary: '#F1C04B',         // الذهبي
      secondary: '#1E293B',       // رمادي داكن (Slate)
      background: '#F9FAFB',      // رمادي فاتح جداً
      text: {
        primary: '#111827',
        secondary: '#6B7280',
      },

      // ألوان حالات
      success: '#10B981',
      error: '#EF4444',
      warning: '#F97316',

      // ألوان رمادية (بديلة للـ gray الافتراضي)
      gray: {
        50: '#F9FAFB',
        100: '#F3F4F6',
        200: '#E5E7EB',
        300: '#D1D5DB',
        400: '#9CA3AF',
        500: '#6B7280',
        600: '#4B5563',
        700: '#374151',
        800: '#1F2937',
        900: '#111827',
      },
    },
  },
  plugins: [],
};
