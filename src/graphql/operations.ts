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

export const GET_PAYMENT_STATUS = gql`
  query GetPaymentStatus($razorpayOrderId: String!) {
    getPaymentStatus(razorpayOrderId: $razorpayOrderId) {
      status
    }
  }
`;

export const GET_BOOKING_BY_ORDER_ID = gql`
  query GetBookingByOrderId($razorpayOrderId: String!) {
    getBookingByOrderId(razorpayOrderId: $razorpayOrderId) {
      bookingNumber
      customerName
      ticketCount
    }
  }
`;
