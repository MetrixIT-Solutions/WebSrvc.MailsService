/**
 * Copyright (C) Skillworks IT Solutions - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const SetRes = require('../SetRes');
const logger = require('../lib/logger');
const MailSmtps = require('../schemas/MailSmtps')

const commCreateFunc = (creatData, callback) => {
  creatData.save().then((resObj) => {
    if (resObj && resObj._id) {
      const sr = SetRes.resData(resObj);
      callback(sr);
    } else {
      const uf = SetRes.createFailed({});
      callback(uf);
    }
  }).catch((err) => {
      logger.error('Un-known Error in daos/CustsMailDao.js, at commCreateFunc:' + err);
      const errRes2 = SetRes.unKnownErr({});
      callback(errRes2);
  });
}

const getSmtpsData = (query, callback) => {
  MailSmtps.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.resData(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in daos/CustsMailDao.js, at getSmtpsData:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

module.exports = {
  commCreateFunc, getSmtpsData
};
