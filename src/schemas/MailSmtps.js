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

// --- Begin: Customers Mail Smtps Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},

  company: { type: String, required: true, index: true, unique: true }, // MetixIT Solutions
  cCode: { type: String, required: true, index: true, unique: true }, // Company Code: METRIX, EPIC

  fromMail: { type: String, required: true }, // 
  fromMailPswd: { type: String, required: true }, // 
  mailServerHost: { type: String, required: true },
  mailServerPort: { type: Number, required: true },
  toMails: { type: String, required: true }, // 'mail1, mail2, mail3'
  senderAdrs: { type: String, required: true },
  serverName: { type: String, required: false }, // hostgator
  service: { type: String, required: false }, // gmail

  delFlag: {type: Boolean, default: false}, // Deleted Flag
  cDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  cDt: {type: Date, required: true}, // Date & Time Number
  uDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  uDt: {type: Date, required: true}, // Date & Time Number
});

schema.index({cDtStr: -1});

module.exports = mongoose.model(config.collCustsMailSmtps, schema);
// --- End: Customers Mail Smtps Schema --- //
