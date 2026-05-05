import { useState } from "react";

function Step3({ formData, setFormData, nextStep, prevStep }) {
  const [selectedAddOns, setSelectedAddOns] = useState(formData.addOns || []);
  const billingType = formData.billing || "monthly";

  const addOnsList = [
    {
      id: "online-service",
      name: "Online service",
      description: "Access to multiplayer games",
      monthlyPrice: 1,
      yearlyPrice: 10
    },
    {
      id: "larger-storage",
      name: "Larger storage",
      description: "Extra 1TB of cloud save",
      monthlyPrice: 2,
      yearlyPrice: 20
    },
    {
      id: "customizable-profile",
      name: "Customizable profile",
      description: "Custom theme on your profile",
      monthlyPrice: 2,
      yearlyPrice: 20
    }
  ];

  const handleToggleAddOn = (addOn) => {
    let updatedAddOns;
    
    if (selectedAddOns.some(item => item.id === addOn.id)) {
      updatedAddOns = selectedAddOns.filter(item => item.id !== addOn.id);
    } else {
      updatedAddOns = [...selectedAddOns, addOn];
    }
    
    setSelectedAddOns(updatedAddOns);
    setFormData({ ...formData, addOns: updatedAddOns });
  };

  const isSelected = (addOnId) => {
    return selectedAddOns.some(item => item.id === addOnId);
  };

  const getPrice = (addOn) => {
    if (billingType === "monthly") {
      return `+$${addOn.monthlyPrice}/mo`;
    } else {
      return `+$${addOn.yearlyPrice}/yr`;
    }
  };

  return (
    <>
      <h2>Pick add-ons</h2>
      <p>Add-ons help enhance your gaming experience.</p>

      {addOnsList.map((addOn) => (
        <div
          key={addOn.id}
          onClick={() => handleToggleAddOn(addOn)}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "20px",
            border: `2px solid ${isSelected(addOn.id) ? "#483eff" : "#d6d9e6"}`,
            borderRadius: "12px",
            marginBottom: "16px",
            cursor: "pointer",
            backgroundColor: isSelected(addOn.id) ? "#f8f9ff" : "white",
            transition: "all 0.2s"
          }}
        >
          <div
            style={{
              width: "20px",
              height: "20px",
              border: `2px solid ${isSelected(addOn.id) ? "#483eff" : "#d6d9e6"}`,
              borderRadius: "4px",
              marginRight: "20px",
              backgroundColor: isSelected(addOn.id) ? "#483eff" : "white",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "white",
              fontSize: "14px"
            }}
          >
            {isSelected(addOn.id) && "✓"}
          </div>

          <div style={{ flex: 1 }}>
            <h3 style={{ margin: 0, fontSize: "16px", color: "#022959" }}>
              {addOn.name}
            </h3>
            <p style={{ margin: "5px 0 0 0", fontSize: "14px", color: "#9699aa" }}>
              {addOn.description}
            </p>
          </div>

          <div style={{ color: "#483eff", fontWeight: 500 }}>
            {getPrice(addOn)}
          </div>
        </div>
      ))}

      <div className="button-group">
        <button className="btn-back" onClick={prevStep}>
          Go Back
        </button>
        <button className="btn-next" onClick={nextStep}>
          Next Step
        </button>
      </div>
    </>
  );
}

export default Step3;