import { connect, useSelector } from "react-redux";

function formatCurrency(value) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function BalanceDisplay({ balance }) {
  const isLoading = useSelector((state) => state.account.isLoading);

  console.log(isLoading);

  return (
    <div className="balance">
      {isLoading ? "Loading..." : formatCurrency(balance)}
    </div>
  );
}

function mapStateToProps(state) {
  return { balance: state.account.balance };
}

export default connect(mapStateToProps)(BalanceDisplay);
