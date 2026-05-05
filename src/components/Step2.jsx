import { useState } from "react";

function Step2({ formData, setFormData, nextStep, prevStep }) {
  const [selectedPlan, setSelectedPlan] = useState(formData.plan || "arcade");
  const [billingType, setBillingType] = useState(formData.billing || "monthly");

  const plans = {
    arcade: { monthly: 9, yearly: 90 },
    advanced: { monthly: 12, yearly: 120 },
    pro: { monthly: 15, yearly: 150 }
  };

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setFormData({ ...formData, plan: plan, billing: billingType });
  };

  const handleBillingToggle = () => {
    const newBilling = billingType === "monthly" ? "yearly" : "monthly";
    setBillingType(newBilling);
    setFormData({ ...formData, billing: newBilling, plan: selectedPlan });
  };

  const handleNext = () => {
    setFormData({ ...formData, plan: selectedPlan, billing: billingType });
    nextStep();
  };

  return (
    <>
      <h2>Select your plan</h2>
      <p>You have the option of monthly or yearly billing.</p>

      <div className="plans-container">
        {/* Arcade Plan */}
        <div
          className={`plan-card ${selectedPlan === "arcade" ? "selected" : ""}`}
          onClick={() => handlePlanSelect("arcade")}
        >
          <div className="plan-icon">🎮</div>
          <h3 className="plan-name">Arcade</h3>
          <p className="plan-price">
            ${billingType === "monthly" ? plans.arcade.monthly : plans.arcade.yearly}/{billingType === "monthly" ? "mo" : "yr"}
          </p>
          {billingType === "yearly" && <p className="plan-free">2 months free</p>}
        </div>

        {/* Advanced Plan */}
        <div
          className={`plan-card ${selectedPlan === "advanced" ? "selected" : ""}`}
          onClick={() => handlePlanSelect("advanced")}
        >
          <div className="plan-icon">🚀</div>
          <h3 className="plan-name">Advanced</h3>
          <p className="plan-price">
            ${billingType === "monthly" ? plans.advanced.monthly : plans.advanced.yearly}/{billingType === "monthly" ? "mo" : "yr"}
          </p>
          {billingType === "yearly" && <p className="plan-free">2 months free</p>}
        </div>

        {/* Pro Plan */}
        <div
          className={`plan-card ${selectedPlan === "pro" ? "selected" : ""}`}
          onClick={() => handlePlanSelect("pro")}
        >
          <div className="plan-icon">💎</div>
          <h3 className="plan-name">Pro</h3>
          <p className="plan-price">
            ${billingType === "monthly" ? plans.pro.monthly : plans.pro.yearly}/{billingType === "monthly" ? "mo" : "yr"}
          </p>
          {billingType === "yearly" && <p className="plan-free">2 months free</p>}
        </div>
      </div>

      {/* Billing Toggle */}
      <div className="toggle-container">
        <span className={`toggle-label ${billingType === "monthly" ? "active" : ""}`}>
          Monthly
        </span>
        <label className="toggle-switch">
          <input
            type="checkbox"
            checked={billingType === "yearly"}
            onChange={handleBillingToggle}
          />
          <span className="slider"></span>
        </label>
        <span className={`toggle-label ${billingType === "yearly" ? "active" : ""}`}>
          Yearly
        </span>
      </div>

      {/* Navigation Buttons */}
      <div className="button-group">
        <button className="btn-back" onClick={prevStep}>
          Go Back
        </button>
        <button className="btn-next" onClick={handleNext}>
          Next Step
        </button>
      </div>
    </>
  );
}

export default Step2;