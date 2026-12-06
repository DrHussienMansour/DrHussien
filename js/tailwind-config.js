tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Cairo', 'sans-serif'] },
      colors: {
        medical: {
          primary: '#0F4C81',
          dark: '#0A355C',
          secondary: '#00A896',
          light: '#E6F4F1',
          bg: '#F8FAFC',
          ink: '#0B1F33'
        },
        whatsapp: { DEFAULT: '#25D366', dark: '#1EBE5D' }
      },
      boxShadow: {
        soft: '0 20px 50px -12px rgba(15,76,129,.18)',
        card: '0 4px 24px -4px rgba(15,76,129,.08)'
      }
    }
  }
};
