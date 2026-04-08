/**
 * Copyright (C) Skillworks IT Solutions - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

var config = require('config');
var mongoose = require('mongoose');
var {v4: uuidv4} = require('uuid');

mongoose.createConnection(config.mongoDBConnection);
const Schema = mongoose.Schema;

// --- Begin: Customers Mail Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},

  company: { type: String, required: true}, // MetixIT Solutions
  cCode: { type: String, required: true}, // Company Code: METRIX, EPIC

  mailType: {type: String, required: true}, // Feed Back, Contact
  subject: {type: String, required: true}, // Mail Subject
  reqBody: {type: Object, required: true}, // Request Body

  delFlag: {type: Boolean, default: false}, // Deleted Flag
  cDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  cDt: {type: Date, required: true}, // Date & Time Number
  uDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  uDt: {type: Date, required: true}, // Date & Time Number
});

schema.index({cDtStr: -1});

module.exports = mongoose.model(config.collCustsMail, schema);
// --- End: Customers Mail Schema --- //
