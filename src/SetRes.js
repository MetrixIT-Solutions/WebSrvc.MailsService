/**
 * Copyright (C) Skillworks IT Solutions - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const apiServerStatus = () => {
  return {httpStatus: 200, status: '200', resData: {message: 'Customers Email API server is running'}};
}
const unKnownErr = () => {
  return {httpStatus: 500, status: '199', resData: {message: '500 - Unknown Error'}};
}
const noData = () => {
  return {httpStatus: 204, status: '204', resData: {message: '204 - No Data Found'}};
}
const mandatoryFileds = () => {
  return {httpStatus: 400, status: '197', resData: {message: 'Provide required field(s) data'}};
}
const invalidToken = () => {
  return { httpStatus: 400, status: '191', resData: { message: 'Invalid token' } };
}
const invalidAccess = () => {
  return {httpStatus: 400, status: '193', resData: {message: 'You do not have access'}};
}
const tokenRequired = () => {
  return { httpStatus: 400, status: '192', resData: { message: 'Token is required' } };
}

const resData = (result) => {
  return { httpStatus: 200, status: '200', resData: { message: 'Success', result } };
}

const createFailed = () => {
  return { httpStatus: 400, status: '196', resData: { message: 'Create Failed' } };
}
const tokenRequried = () => {
  return {httpStatus: 400, status: '192', resData: {message: 'Token is required'}};
}


module.exports = {
  resData, mandatoryFileds, invalidToken, tokenRequired, invalidAccess,
  createFailed, tokenRequried, apiServerStatus, unKnownErr, noData
}
