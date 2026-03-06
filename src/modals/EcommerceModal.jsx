import ModalShell from "./ModalShell";

export default function EcommerceModal({ closeModal }) {

  return (

    <ModalShell closeModal={closeModal}>

      <h2>E-Commerce Demand Forecast</h2>

      <p>
        Hybrid forecasting system predicting retail demand
        12 weeks ahead using Prophet and XGBoost.
      </p>

      <ul>
        <li>Time series forecasting</li>
        <li>SKU-level predictions</li>
        <li>Streamlit dashboard</li>
        <li>Reduced overstock by 23%</li>
      </ul>

    </ModalShell>

  );
}