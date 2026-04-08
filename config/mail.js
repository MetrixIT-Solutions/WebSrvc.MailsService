/**
 * Copyright (C) Skillworks IT Solutions - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const nodemailer = require('nodemailer');
const smtpTransport = require('nodemailer-smtp-transport');
const logger = require('../src/lib/logger');

// --- Begin sendEMail: Code to send an email

const sendEMail = (mailResData, mailSubject, htmlContent, attachs, callback) => {
  const srvc = mailResData.service ? {service: mailResData.service} : {};
  const name = mailResData.serverName ? {name: mailResData.serverName} : {};
  const attachments = attachs.length ? {attachments: attachs} : {};
  var transporter = nodemailer.createTransport(smtpTransport({
    ...srvc,
    ...name,
    host: mailResData.mailServerHost,
    port: mailResData.mailServerPort,
    secure: true,
    tls: {rejectUnauthorized: false},
    auth: {
      user: mailResData.fromMail,
      pass: mailResData.fromMailPswd
    }
  }));
  var mailOptions = {
    from: mailResData.senderAdrs,
    to: mailResData.toMails,
    subject: mailSubject,
    html: htmlContent,
    ...attachments
  };
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      logger.error('There was an Error in config/mail.js, at sendEMail function:', error);
      return callback(error, info);
    } else {
      return callback(error, info);
    }
  });
}
// --- End sendEMail: Code to send an mail

module.exports = {
  sendEMail
};

process.env['NODE_TLS_REJECT_UNAUTHORIZED'] = '1';
