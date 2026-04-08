/**
 * Copyright (C) Skillworks IT Solutions - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

var { v4: uuidv4 } = require('uuid');
const CommonSrvc = require('../services/CommonSrvc');

const custMailSmtpsCreate = (reqBody) => {
  const currentUTC = CommonSrvc.currUTCObj();
  return {
    _id: uuidv4(),

    company: reqBody.company,
    cCode: reqBody.cCode,

    fromMail: reqBody.fromMail,
    fromMailPswd: reqBody.fromMailPswd,
    mailServerHost: reqBody.mailServerHost,
    mailServerPort: reqBody.mailServerPort,
    toMails: reqBody.toMails.join(', '),
    senderAdrs: reqBody.senderAdrs,
    serverName: reqBody.serverName || '',
    service: reqBody.service || '',

    cDtStr: currentUTC.currUTCDtTmStr,
    cDt: currentUTC.currUTCDtTm,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDt: currentUTC.currUTCDtTm
  }
};

const custCreateMail = (id, reqBody) => {
  const currentUTC = CommonSrvc.currUTCObj();
  return {
    _id: id ? id : uuidv4(),

    company: reqBody.company,
    cCode: reqBody.cCode,

    mailType: reqBody.mailType,
    subject: reqBody.subject,
    reqBody,

    cDtStr: currentUTC.currUTCDtTmStr,
    cDt: currentUTC.currUTCDtTm,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDt: currentUTC.currUTCDtTm
  }
}

const getSmtpsData = (cCode) => {
  return { delFlag: false, cCode };
}

module.exports = {
  custMailSmtpsCreate, custCreateMail, getSmtpsData
};
