import { useState } from "react";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import Step4 from "./components/Step4";
import "./App.css";

function App() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    // Step 1
    name: "",
    email: "",
    phone: "",
    // Step 2
    plan: "arcade",
    billing: "monthly",
    // Step 3
    addOns: []
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div className="container">
      <div className="card">
        {/* Sidebar */}
        <div className="sidebar">
          <div className={`step-item ${step === 1 ? "active" : ""}`}>
            <div className="step-number">1</div>
            <div className="step-text">
              <p>STEP 1</p>
              <h4>YOUR INFO</h4>
            </div>
          </div>

          <div className={`step-item ${step === 2 ? "active" : ""}`}>
            <div className="step-number">2</div>
            <div className="step-text">
              <p>STEP 2</p>
              <h4>SELECT PLAN</h4>
            </div>
          </div>

          <div className={`step-item ${step === 3 ? "active" : ""}`}>
            <div className="step-number">3</div>
            <div className="step-text">
              <p>STEP 3</p>
              <h4>ADD-ONS</h4>
            </div>
          </div>

          <div className={`step-item ${step === 4 ? "active" : ""}`}>
            <div className="step-number">4</div>
            <div className="step-text">
              <p>STEP 4</p>
              <h4>SUMMARY</h4>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="content">
          {step === 1 && (
            <Step1
              formData={formData}
              setFormData={setFormData}
              nextStep={nextStep}
            />
          )}
          {step === 2 && (
            <Step2
              formData={formData}
              setFormData={setFormData}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}
          {step === 3 && (
            <Step3
              formData={formData}
              setFormData={setFormData}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}
          {step === 4 && (
            <Step4
              formData={formData}
              setFormData={setFormData}
              prevStep={prevStep}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;