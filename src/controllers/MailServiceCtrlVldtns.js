/**
 * Copyright (C) Skillworks IT Solutions - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const SetRes = require('../SetRes');

const createMailSmtpsValid = (req) => {
  const reqBody = req.body;
    const vldn = smtpsVldData(reqBody);
    if (!vldn) {
      const msId = SetRes.mandatoryFileds();
      return { flag: false, result: msId };
    } else {
      return { flag: true };
    }
};

const sentMailValid = (req) => {
  const reqBody = req.body;
    const vldn = createMailValid(reqBody);
    if (!vldn) {
      const msId = SetRes.mandatoryFileds();
      return { flag: false, result: msId };
    } else {
      return { flag: true };
    }
};

const sentAttachMailValid = (req) => {
  const reqBody = JSON.parse(req.body.mailData);
    const vldn = createMailValid(reqBody);
    if (req.files?.length == 0 || !vldn) {
      const msId = SetRes.mandatoryFileds();
      return { flag: false, result: msId };
    } else {
      return { flag: true };
    }
};

module.exports = { createMailSmtpsValid, sentMailValid, sentAttachMailValid};

const smtpsVldData = (reqBody) => {
  if (reqBody.company && reqBody.cCode && reqBody.fromMail && reqBody.fromMailPswd && reqBody.mailServerHost
    && reqBody.mailServerPort && reqBody.toMails && reqBody.senderAdrs) {
    return true;
  } else {
    return false;
  }
};

const createMailValid = (reqBody) => {
  if (reqBody.company && reqBody.cCode && reqBody.subject && reqBody.mailType && reqBody.content) {
    return true;
  } else {
    return false;
  }
};
