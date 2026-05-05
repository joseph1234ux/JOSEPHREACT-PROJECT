import { useState } from "react";

function Step1({ formData, setFormData, nextStep }) {
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "This field is required";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "This field is required";
    } else if (!formData.email.includes("@") || !formData.email.includes(".")) {
      newErrors.email = "Enter a valid email (e.g., name@example.com)";
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = "This field is required";
    }
    
    return newErrors;
  };

  const handleNext = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      setErrors({});
      nextStep();
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <>
      <h2>Personal info</h2>
      <p>Please provide your name, email address, and phone number.</p>

      <div className="form-group">
        <div className="form-row">
          <label>Name</label>
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>
        <input
          type="text"
          placeholder="e.g. Vanessa Mint"
          value={formData.name}
          className={errors.name ? "error-input" : ""}
          onChange={(e) => {
            setFormData({ ...formData, name: e.target.value });
            if (errors.name) setErrors({ ...errors, name: "" });
          }}
        />
      </div>

      <div className="form-group">
        <div className="form-row">
          <label>Email Address</label>
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>
        <input
          type="email"
          placeholder="e.g. vanessamint@example.com"
          value={formData.email}
          className={errors.email ? "error-input" : ""}
          onChange={(e) => {
            setFormData({ ...formData, email: e.target.value });
            if (errors.email) setErrors({ ...errors, email: "" });
          }}
        />
      </div>

      <div className="form-group">
        <div className="form-row">
          <label>Phone Number</label>
          {errors.phone && <span className="error-message">{errors.phone}</span>}
        </div>
        <input
          type="tel"
          placeholder="e.g. +1 234 567 890"
          value={formData.phone}
          className={errors.phone ? "error-input" : ""}
          onChange={(e) => {
            setFormData({ ...formData, phone: e.target.value });
            if (errors.phone) setErrors({ ...errors, phone: "" });
          }}
        />
      </div>

      <div className="button-group">
        <div></div>
        <button className="btn-next" onClick={handleNext}>
          Next Step
        </button>
      </div>
    </>
  );
}

export default Step1;