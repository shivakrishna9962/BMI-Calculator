import { useState } from 'react'
import './App.css'

function App() {
  // BMI API Configuration - Using APIVerve BMI Calculator API
  const BMI_API_URL = 'https://api.apiverve.com/v1/bmicalculator'
  const BMI_API_TOKEN = '20d5cf2c-884c-43b2-a1d5-3075352d8735' // Replace with your APIVerve API key (free tier available)
  const API_CONFIGURED = BMI_API_TOKEN !== 'YOUR_APIVERVE_KEY'

  const [formData, setFormData] = useState({
    height: '',
    weight: '',
    unit: 'metric' // metric for cm/kg, imperial for ft/lbs
  })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [apiStatus, setApiStatus] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const toggleUnit = () => {
    setFormData(prev => ({
      ...prev,
      unit: prev.unit === 'metric' ? 'imperial' : 'metric'
    }))
  }

  // Helper functions for BMI categorization (fallback)
  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return 'Underweight'
    if (bmi >= 18.5 && bmi < 25) return 'Normal'
    if (bmi >= 25 && bmi < 30) return 'Overweight'
    return 'Obesity'
  }

  const getBMIAdvice = (bmi) => {
    if (bmi < 18.5) {
      return 'Consider consulting with a healthcare provider about healthy weight gain strategies.'
    } else if (bmi >= 18.5 && bmi < 25) {
      return 'Great job! Maintain your healthy lifestyle with balanced diet and regular exercise.'
    } else {
      return 'Time to run! By maintaining a healthy weight, you lower your risk of developing serious health problems.'
    }
  }

  const calculateBMI = async () => {
    if (!formData.height || !formData.weight) {
      setError('Please fill in height and weight fields')
      return
    }

    setLoading(true)
    setError('')
    setApiStatus('')

    // Convert units for API call
    let heightValue = parseFloat(formData.height)
    let weightValue = parseFloat(formData.weight)

    // API expects metric units (cm and kg)
    if (formData.unit === 'imperial') {
      heightValue = heightValue * 30.48 // feet to cm
      weightValue = weightValue * 0.453592 // pounds to kg
    }

    if (API_CONFIGURED) {
      try {
        setApiStatus('Calculating BMI using API...')

        const response = await fetch(`${BMI_API_URL}?weight=${weightValue}&height=${heightValue}&unit=metric`, {
          method: 'GET',
          headers: {
            'X-API-Key': BMI_API_TOKEN,
            'Content-Type': 'application/json'
          }
        })

        if (response.ok) {
          const data = await response.json()

          if (data.data && data.data.bmi) {
            setResult({
              bmi: data.data.bmi.toFixed(2),
              category: data.data.risk || getBMICategory(data.data.bmi),
              advice: data.data.summary || getBMIAdvice(data.data.bmi),
              healthyRange: '18.5 - 25 kg/m²',
              source: 'API'
            })
            setApiStatus('BMI calculated successfully using API')
            setLoading(false)
            return
          }
        } else if (response.status === 401) {
          setApiStatus('Invalid API key - using local calculation')
        } else if (response.status === 429) {
          setApiStatus('API rate limit exceeded - using local calculation')
        } else {
          setApiStatus(`API failed (${response.status}) - using local calculation`)
        }
      } catch (apiError) {
        console.error('API Error:', apiError)
        setApiStatus('API request failed - using local calculation')
      }
    } else {
      setApiStatus('API key not configured - using local calculation')
    }

    // Fallback to local calculation
    try {
      let heightInMeters = heightValue
      let weightInKg = weightValue

      // Convert to metric if needed for local calculation
      if (formData.unit === 'imperial') {
        heightInMeters = parseFloat(formData.height) * 0.3048 // feet to meters
        weightInKg = parseFloat(formData.weight) * 0.453592 // pounds to kg
      } else {
        heightInMeters = parseFloat(formData.height) / 100 // cm to meters
      }

      const bmi = weightInKg / (heightInMeters * heightInMeters)

      setResult({
        bmi: bmi.toFixed(2),
        category: getBMICategory(bmi),
        advice: getBMIAdvice(bmi),
        healthyRange: '18.5 - 25 kg/m²',
        source: 'Local'
      })
    } catch (calcError) {
      setError('Error calculating BMI. Please check your inputs.')
    }

    setLoading(false)
  }

  const getBMIColor = (bmi) => {
    const bmiValue = parseFloat(bmi)
    if (bmiValue < 18.5) return '#74C0FC' // Light blue for underweight
    if (bmiValue < 25) return '#51CF66' // Green for normal
    if (bmiValue < 30) return '#FFD43B' // Yellow for overweight
    return '#FF6B6B' // Red for obesity
  }

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <div className="logo">
            <div className="scale-icon">
              <div className="scale-body"></div>
              <div className="scale-needle"></div>
            </div>
          </div>
          <div className="title">
            <h1>BMI Calculator</h1>
            <p>Body Mass Index Calculator with API</p>
          </div>
        </div>

        <div className="calculator-container">
          <div className="form-section">
            <div className="form-group">
              <label>HEIGHT</label>
              <div className="height-inputs">
                <input
                  type="number"
                  name="height"
                  value={formData.height}
                  onChange={handleInputChange}
                  placeholder={formData.unit === 'metric' ? '170' : '5.7'}
                  step="0.1"
                />
                <span className="unit">
                  {formData.unit === 'metric' ? 'cm' : 'ft'}
                </span>
              </div>
              <button className="switch-unit" onClick={toggleUnit}>
                Switch to {formData.unit === 'metric' ? 'ft' : 'cm'}
              </button>
            </div>

            <div className="form-group">
              <label>WEIGHT</label>
              <div className="input-group">
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleInputChange}
                  placeholder={formData.unit === 'metric' ? '70' : '154'}
                  step="0.1"
                />
                <span className="unit">
                  {formData.unit === 'metric' ? 'kg' : 'lbs'}
                </span>
              </div>
            </div>

            <button
              className="calculate-btn"
              onClick={calculateBMI}
              disabled={loading}
            >
              {loading ? 'Calculating...' : 'Calculate BMI'}
            </button>

            {error && <div className="error">{error}</div>}

            {apiStatus && (
              <div className={`api-status ${API_CONFIGURED ? 'configured' : 'not-configured'}`}>
                {apiStatus}
              </div>
            )}

            {!API_CONFIGURED && (
              <div className="api-notice">
                <strong>Note:</strong> To use the BMI API, get a free API key from APIVerve and replace 'YOUR_APIVERVE_KEY' in the code.
                Currently using local calculation. <a href="https://apiverve.com/" target="_blank" rel="noopener noreferrer">Get Free API Key</a>
              </div>
            )}
          </div>

          {result && (
            <div className="result-section">
              <div className="bmi-result">
                <h3>Your BMI is</h3>
                <div
                  className="bmi-value"
                  style={{ backgroundColor: getBMIColor(result.bmi) }}
                >
                  {result.bmi}
                </div>

                <div className="calculation-source">
                  <small>Calculated using: {result.source} calculation</small>
                </div>

                <div className="bmi-scale">
                  <div className="scale-bar">
                    <div className="scale-segment underweight"></div>
                    <div className="scale-segment normal"></div>
                    <div className="scale-segment overweight"></div>
                    <div className="scale-segment obesity"></div>
                  </div>
                  <div className="scale-labels">
                    <span>Underweight</span>
                    <span>Normal</span>
                    <span>Overweight</span>
                    <span>Obesity</span>
                  </div>
                </div>

                <div className="advice">
                  <h4 style={{ color: result.category === 'Overweight' || result.category === 'Obesity' ? '#FF6B6B' : '#51CF66' }}>
                    {result.category === 'Overweight' || result.category === 'Obesity' ? 'Time to run!' : 'Great!'}
                  </h4>
                  <p>{result.advice}</p>
                  <small>Healthy BMI range: {result.healthyRange}</small>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App