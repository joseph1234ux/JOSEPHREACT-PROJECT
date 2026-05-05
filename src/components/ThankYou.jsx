function ThankYou({ formData }) {
  return (
    <div className="thankyou">
      <div className="thankyou-icon">🎮</div>
      <h2>Thank you!</h2>
      <p>
        Thanks for confirming your subscription! We hope you have fun using our platform. 
        If you ever need support, please feel free to email us at support@loremgaming.com.
      </p>
      <button 
        className="btn-next" 
        onClick={() => window.location.reload()}
        style={{ marginTop: "30px" }}
      >
        Start Over
      </button>
    </div>
  );
}

export default ThankYou;