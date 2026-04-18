import PropTypes from 'prop-types';
import GooglePayButtonReact from '@google-pay/button-react';
import { googlePayBaseConfiguration } from '../../services/googlePay';

const GooglePayButton = ({ amount, onPaymentSuccess, onPaymentCancel, onPaymentError }) => {
  const paymentRequest = {
    ...googlePayBaseConfiguration,
    transactionInfo: {
      totalPriceStatus: 'FINAL',
      totalPriceLabel: 'Total',
      totalPrice: amount.toString(),
      currencyCode: 'INR',
      countryCode: 'IN',
    },
    merchantInfo: {
      merchantName: 'ShopIQ Dev Hackathon',
      merchantId: '12345678901234567890',
    },
  };

  return (
    <div className="w-full flex justify-center mt-4 google-pay-wrapper rounded-xl overflow-hidden hover:shadow-lg transition">
      <GooglePayButtonReact
        environment="TEST"
        paymentRequest={paymentRequest}
        onLoadPaymentData={paymentRequest => {
          console.log('load payment data', paymentRequest);
          if (onPaymentSuccess) onPaymentSuccess(paymentRequest);
        }}
        onCancel={reason => {
          console.log('payment cancelled', reason);
          if (onPaymentCancel) onPaymentCancel();
        }}
        onError={error => {
          console.error('payment error', error);
          if (onPaymentError) onPaymentError(error);
        }}
        buttonColor="black"
        buttonType="checkout"
        buttonSizeMode="fill"
        className="w-full h-12"
      />
    </div>
  );
};

GooglePayButton.propTypes = {
  amount: PropTypes.number.isRequired,
  onPaymentSuccess: PropTypes.func,
  onPaymentCancel: PropTypes.func,
  onPaymentError: PropTypes.func,
};

export default GooglePayButton;
