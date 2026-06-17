import { gql } from '@apollo/client';

export const CREATE_PAYMENT_ORDER = gql`
  mutation CreatePaymentOrder(
    $eventId: ID!
    $categoryId: ID!
    $quantity: Int!
    $customerName: String!
    $phone: String!
    $email: String!
  ) {
    createPaymentOrder(
      eventId: $eventId
      categoryId: $categoryId
      quantity: $quantity
      customerName: $customerName
      phone: $phone
      email: $email
    ) {
      orderId
      amount
      currency
    }
  }
`;

export const VERIFY_PAYMENT = gql`
  mutation VerifyPayment(
    $razorpayOrderId: String!
    $razorpayPaymentId: String!
    $razorpaySignature: String!
  ) {
    verifyPayment(
      razorpayOrderId: $razorpayOrderId
      razorpayPaymentId: $razorpayPaymentId
      razorpaySignature: $razorpaySignature
    ) {
      success
      message
      tickets {
        ticketNumber
        qrCodeUrl
      }
    }
  }
`;
