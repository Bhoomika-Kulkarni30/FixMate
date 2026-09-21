import { Payment } from '../models/Payment.js';
import { ServiceRequest } from '../models/ServiceRequest.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const pay = asyncHandler(async (req, res) => {
  const { serviceRequestId, method } = req.body;
  if (!['cash', 'upi', 'card'].includes(method)) throw new ApiError(400, 'Invalid payment method.');

  const request = await ServiceRequest.findById(serviceRequestId);

  if (!request || String(request.customer) !== String(req.user._id)) throw new ApiError(404, 'Request not found.');
if (request.status !== 'completed') {
  throw new ApiError(400, 'Payment is available only after service completion.');
}
  const amount = (request.finalPrice || request.estimatedPriceMin || 0) + (request.additionalApproved ? request.additionalCharges : 0);
  let payment = await Payment.findOne({ serviceRequest: request._id });
  if (!payment) {
    payment = await Payment.create({
      serviceRequest: request._id,
      customer: req.user._id,
      amount,
      method,
      status: method === 'cash' ? 'pending' : 'paid',
    });
  } else {
    payment.method = method;
    payment.amount = amount;
payment.status = method === 'cash' ? 'pending' : 'paid';
    await payment.save();
  }
  res.json(payment);
});

export const getPayment = asyncHandler(async (req, res) => {
  const payment = await Payment.findOne({ serviceRequest: req.params.requestId, customer: req.user._id });
  res.json(payment);
});
