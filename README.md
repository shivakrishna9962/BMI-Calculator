# BMI Calculator

A modern, responsive BMI (Body Mass Index) calculator built with React and Vite that integrates with the Nutritionix BMI API.

## Features

- **Responsive Design**: Matches the provided UI design with a clean, modern interface
- **API Integration**: Uses the Nutritionix BMI API (https://api.nutritionix.com/v1_1/bmi)
- **Fallback Calculation**: Local BMI calculation if API is unavailable
- **Unit Support**: Both metric (cm/kg) and imperial (ft/lbs) units
- **Visual Results**: Color-coded BMI results with health advice
- **Mobile Friendly**: Responsive design that works on all devices

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Nutritionix API (Optional)**
   - Sign up at [Nutritionix Developer Portal](https://developer.nutritionix.com/)
   - Get your App ID and App Key from your dashboard
   - In `src/App.jsx`, replace the credentials:
   ```javascript
   const NUTRITIONIX_APP_ID = 'your-app-id-here'
   const NUTRITIONIX_APP_KEY = 'your-app-key-here'
   ```
   - **Note**: The app works perfectly without the API credentials using local calculation

3. **Run the Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## API Integration

The app attempts to use the Nutritionix BMI endpoint with the following payload:
```json
{
  "height": 170,
  "weight": 70,
  "age": 30,
  "sex": "m"
}
```

Headers required:
```javascript
{
  'Content-Type': 'application/json',
  'x-app-id': 'YOUR_APP_ID',
  'x-app-key': 'YOUR_APP_KEY'
}
```

If the API is unavailable or returns an error, the app falls back to local BMI calculation using the standard formula: `BMI = weight(kg) / height(m)²`

## Usage

1. Select your gender (Male/Female)
2. Enter your age (2-120 years)
3. Enter your height (supports both cm and ft)
4. Enter your weight (supports both kg and lbs)
5. Click "Calculate" to get your BMI result

The result includes:
- Your BMI value with color coding
- BMI category (Underweight, Normal, Overweight, Obesity)
- Health advice based on your BMI
- Visual scale showing where your BMI falls

## Troubleshooting API Errors

If you see API errors in the network tab:

1. **Missing Credentials**: The app will automatically fall back to local calculation
2. **Invalid Credentials**: Check that your Nutritionix App ID and App Key are correct
3. **Rate Limiting**: You may have exceeded the API rate limits
4. **Network Issues**: Check your internet connection

**The app works perfectly without the API** - it uses a reliable local BMI calculation as fallback.

## Technologies Used

- React 19
- Vite
- CSS3 with modern features
- Nutritionix API integration
- Responsive design principles

## License

This project is open source and available under the MIT License.