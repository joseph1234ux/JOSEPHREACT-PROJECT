import { useState } from "react";
import ThankYou from "./ThankYou";  // 👈 Import ThankYou component

function Step4({ formData, setFormData, prevStep }) {
  const [isConfirmed, setIsConfirmed] = useState(false);

  const { plan, billing, addOns } = formData;

  const planPrices = {
    arcade: { monthly: 9, yearly: 90 },
    advanced: { monthly: 12, yearly: 120 },
    pro: { monthly: 15, yearly: 150 }
  };

  const planDisplayNames = {
    arcade: "Arcade",
    advanced: "Advanced",
    pro: "Pro"
  };

  const getPlanPrice = () => {
    const price = planPrices[plan][billing];
    return billing === "monthly" ? `$${price}/mo` : `$${price}/yr`;
  };

  const getPlanTotal = () => {
    return planPrices[plan][billing];
  };

  const getAddOnTotal = () => {
    let total = 0;
    if (addOns && addOns.length > 0) {
      addOns.forEach(addOn => {
        if (billing === "monthly") {
          total += addOn.monthlyPrice;
        } else {
          total += addOn.yearlyPrice;
        }
      });
    }
    return total;
  };

  const getTotal = () => {
    return getPlanTotal() + getAddOnTotal();
  };

  const handleConfirm = () => {
    setIsConfirmed(true);
    console.log("Order confirmed!", formData);
  };

  const handleChangePlan = () => {
    prevStep();
    prevStep();
  };

  const handleChangeAddOns = () => {
    prevStep();
  };

  // 👈 Show ThankYou component after confirmation
  if (isConfirmed) {
    return <ThankYou formData={formData} />;
  }

  return (
    <>
      <h2>Finishing up</h2>
      <p>Double-check everything looks OK before confirming.</p>

      <div className="summary-card">
        <div className="summary-plan">
          <div>
            <h3 style={{ margin: 0, color: "#022959" }}>
              {planDisplayNames[plan]} ({billing === "monthly" ? "Monthly" : "Yearly"})
            </h3>
            <span className="summary-change" onClick={handleChangePlan}>
              Change
            </span>
          </div>
          <div style={{ fontWeight: "bold", color: "#022959" }}>
            {getPlanPrice()}
          </div>
        </div>

        {addOns && addOns.length > 0 ? (
          <div>
            {addOns.map((addOn, index) => (
              <div key={index} className="summary-addon">
                <span>{addOn.name}</span>
                <span style={{ color: "#022959" }}>
                  {billing === "monthly" 
                    ? `+$${addOn.monthlyPrice}/mo` 
                    : `+$${addOn.yearlyPrice}/yr`
                  }
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="summary-addon">
            <span>No add-ons selected</span>
            <span className="summary-change" onClick={handleChangeAddOns}>
              Add add-ons
            </span>
          </div>
        )}
      </div>

      <div className="summary-total">
        <span style={{ color: "#9699aa" }}>
          Total {billing === "monthly" ? "(per month)" : "(per year)"}
        </span>
        <span className="total-price">
          +${getTotal()}{billing === "monthly" ? "/mo" : "/yr"}
        </span>
      </div>

      <div className="button-group">
        <button className="btn-back" onClick={prevStep}>
          Go Back
        </button>
        <button className="btn-next btn-confirm" onClick={handleConfirm}>
          Confirm
        </button>
      </div>
    </>
  );
}

export default Step4;