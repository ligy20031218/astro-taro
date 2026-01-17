# 🌟 Tarot & Astrology - Advanced Cosmic Insights

A comprehensive web application for personalized astrology readings and tarot card interpretations with mystical design and advanced features.

## ✨ Features

### 🔮 Basic Features
- **Zodiac Sign Calculation**: Enter your date of birth to discover your sun sign
- **Daily/Monthly/Yearly Horoscopes**: Personalized readings based on your zodiac sign
- **Three-Card Tarot Spreads**: Quick insights with past, present, and future guidance

### 🌟 Advanced Features
- **Detailed Horoscope Analysis**: 
  - Love, Career, Wealth, and Health scores (0-100)
  - Key dates for important decisions
  - Personalized DO's and DON'Ts
  - Lucky colors and numbers
  - AI-generated comprehensive readings

- **Advanced Tarot System**:
  - **4 Different Spreads**:
    - 3-Card (Past/Present/Future)
    - Celtic Cross (10 cards) - Deep dive analysis
    - Relationship Spread (7 cards) - Love and partnership insights
    - Zodiac Wheel (12 cards) - Yearly overview by astrological houses
  - **78-Card Complete Deck**: All Major and Minor Arcana
  - **Deterministic Readings**: Reproducible draws using seeded randomization
  - **Custom Questions**: Ask specific questions for targeted guidance
  - **AI-Powered Interpretations**: Detailed readings with actionable advice

- **Natal Chart Computation**: 
  - Planetary positions and aspects
  - House calculations
  - Birth data management

## 🎨 Design

- **Mystical Theme**: Dark navy background (#0B1426) with golden constellation patterns
- **Celestial Elements**: Sunburst headers, radiating lines, and star patterns
- **Glassmorphism Cards**: Translucent cards with golden borders and mystical shadows
- **Responsive Design**: Works beautifully on all devices
- **Accessibility**: Readable fonts and dyslexia-friendly design

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Open in Browser**:
   Visit `http://localhost:3000`

## 📡 API Endpoints

### Basic APIs
- `GET /api/horoscope?sign=Aries&horizon=daily` - Basic horoscope
- `GET /api/tarot` - Simple three-card spread

### Advanced APIs
- `POST /api/horoscope/detailed` - Detailed horoscope with scores and insights
- `POST /api/tarot/advanced` - Advanced tarot with multiple spreads
- `GET /api/tarot/spreads` - Available tarot spread types
- `POST /api/astrology/compute` - Natal chart computation

## 🔧 Technical Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS with custom mystical theme
- **Fonts**: Google Fonts (Playfair Display, Inter)
- **API**: Next.js API Routes
- **Data Models**: Comprehensive TypeScript interfaces

## 📊 Data Models

### Birth Data
```typescript
type BirthData = {
  name?: string;
  birthDateISO: string;
  birthTimeLocal?: string;
  birthPlace: { city: string; lat: number; lon: number; };
  // ... more fields
};
```

### Horoscope Unit
```typescript
type HoroscopeUnit = {
  scope: 'weekly'|'monthly';
  scores: { love: number; career: number; wealth: number; health: number; };
  keyDates: string[];
  tipsDo: string[];
  tipsDont: string[];
  lucky: { color?: string; number?: number; };
  text: string;
};
```

### Tarot Session
```typescript
type TarotSession = {
  seed: string;
  spread: TarotSpread;
  cards: TarotCard[];
  question: string;
  readingText: string;
};
```

## 🎯 Usage Examples

### Get Detailed Horoscope
```javascript
const response = await fetch('/api/horoscope/detailed', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    sign: 'Aries',
    scope: 'weekly',
    startDate: '2024-01-01'
  })
});
```

### Draw Advanced Tarot
```javascript
const response = await fetch('/api/tarot/advanced', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    spreadName: 'celtic',
    userId: 'user-123',
    question: 'What should I focus on this month?'
  })
});
```

## 🔮 Tarot Spreads

1. **3-Card Spread**: Quick daily guidance
2. **Celtic Cross**: Comprehensive life analysis (10 cards)
3. **Relationship Spread**: Love and partnership insights (7 cards)
4. **Zodiac Wheel**: Yearly overview by astrological houses (12 cards)

## 🌟 Features in Development

- [ ] AI-powered natal chart interpretations
- [ ] Synastry compatibility readings
- [ ] Advanced transit analysis
- [ ] User accounts and reading history
- [ ] Mobile app version
- [ ] Premium subscription features

## 📝 Privacy & Ethics

- **Entertainment Only**: All readings are for entertainment and reflection
- **No Medical/Financial Advice**: Not a substitute for professional guidance
- **Data Privacy**: Minimal data collection, clear consent, deletion options
- **Inclusive Language**: Neutral, empowering interpretations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Tarot card meanings based on traditional interpretations
- Astrological calculations inspired by Swiss Ephemeris
- Design inspired by mystical and celestial themes
- Built with modern web technologies for optimal user experience

---

**Remember**: Astrology and tarot provide guidance, not destiny. Your free will and conscious choices remain the most powerful forces in shaping your experience. ✨