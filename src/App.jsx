import React, { useState } from 'react';
import { 
  Shield, 
  DollarSign, 
  Hash, 
  MapPin, 
  CreditCard,
  ShieldAlert,
  ShieldCheck,
  ChevronRight,
  Loader2
} from 'lucide-react';
import './App.css';

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [formData, setFormData] = useState({
    amount: '',
    receiverId: '',
    location: '',
    type: 'purchase'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAnalyze = (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    // Simulate API call for intelligent fraud detection
    setTimeout(() => {
      const amountValue = parseFloat(formData.amount);
      const isHighAmount = amountValue > 5000;
      const isRiskyLocation = formData.location.toLowerCase().includes('unknown');
      
      // Simple mockup logic to simulate a machine learning risk score
      let score = Math.floor(Math.random() * 20) + 5; // Base safe score
      
      if (isHighAmount) score += 30;
      if (isRiskyLocation) score += 40;
      if (formData.type === 'transfer' && isHighAmount) score += 20;

      // Cap at 99%
      score = Math.min(score, 99);
      
      const isFraud = score > 65;

      setResult({
        isFraud,
        score,
        message: isFraud ? "High Risk Detected" : "Transaction Safe"
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="app-container fade-in">
      <header className="header">
        <div className="logo-icon">
          <Shield size={28} />
        </div>
        <div>
          <h1 className="title">DefendAI</h1>
          <p className="subtitle">Intelligent Fraud Detection</p>
        </div>
      </header>

      <form className="form" onSubmit={handleAnalyze}>
        {/* Amount Input */}
        <div className="input-group">
          <label className="label">Amount (USD)</label>
          <div className="input-wrapper">
            <DollarSign className="input-icon" size={18} />
            <input 
              type="number" 
              name="amount"
              className="input-field" 
              placeholder="e.g. 250.00"
              value={formData.amount}
              onChange={handleChange}
              required
              min="0.01"
              step="any"
            />
          </div>
        </div>

        {/* Receiver ID Input */}
        <div className="input-group">
          <label className="label">Receiver ID</label>
          <div className="input-wrapper">
            <Hash className="input-icon" size={18} />
            <input 
              type="text" 
              name="receiverId"
              className="input-field" 
              placeholder="Enter User or Merchant ID"
              value={formData.receiverId}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Location Input */}
        <div className="input-group">
          <label className="label">Location</label>
          <div className="input-wrapper">
            <MapPin className="input-icon" size={18} />
            <input 
              type="text" 
              name="location"
              className="input-field" 
              placeholder="e.g. New York, US"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Transaction Type */}
        <div className="input-group">
          <label className="label">Transaction Type</label>
          <div className="input-wrapper">
            <CreditCard className="input-icon" size={18} />
            <select 
              name="type"
              className="input-field" 
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value="purchase">Online Purchase</option>
              <option value="transfer">Peer to Peer Transfer</option>
              <option value="withdrawal">ATM Withdrawal</option>
              <option value="subscription">Recurring Subscription</option>
            </select>
          </div>
        </div>

        <button 
          type="submit" 
          className="analyze-button"
          disabled={loading || !formData.amount || !formData.receiverId || !formData.location}
        >
          {loading ? (
            <>
              <Loader2 className="spinner" size={20} />
              Analyzing...
            </>
          ) : (
            <>
              Analyze Transaction
              <ChevronRight size={20} />
            </>
          )}
        </button>
      </form>

      {/* Result UI */}
      {result && (
        <div className="result-section slide-down">
          <div className={`result-card ${result.isFraud ? 'fraud' : 'safe'}`}>
            <div className="result-icon-wrapper">
              {result.isFraud ? <ShieldAlert size={28} /> : <ShieldCheck size={28} />}
            </div>
            
            <div>
              <h3 className="result-title">{result.message}</h3>
              <div className="risk-score">{result.score}%</div>
              <p className="risk-label">Risk Probability</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
