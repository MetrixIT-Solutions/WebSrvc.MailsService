/**
 * Copyright (C) Skillworks IT Solutions - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const MailServiceDaoImpl = require('../daosimplements/MailServiceDaoImpl');
const MailServiceDao = require('../daos/MailServiceDao');
const SentMails = require('../schemas/SentMails');
const MailSmtps = require('../schemas/MailSmtps');
const Mail = require('../../config/mail');
const config = require('config');
const logger = require('../lib/logger');
const awsS3bucket = require('../AwsS3Bucket');
const cs = require('./CommonSrvc');
const SetRes = require('../SetRes');

const createMailSmtps = (reqBody, callback) => {
  const obj = MailServiceDaoImpl.custMailSmtpsCreate(reqBody);
  const createObj = new MailSmtps(obj);
  MailServiceDao.commCreateFunc(createObj, callback);
};

const sentMail = (reqBody, callback) => {
  const obj = MailServiceDaoImpl.custCreateMail('', reqBody);
  const createObj = new SentMails(obj);
  MailServiceDao.commCreateFunc(createObj, (resObj) => {
    if (resObj.status == '200') {
      callback(resObj);
      const query = MailServiceDaoImpl.getSmtpsData(reqBody.cCode);
      MailServiceDao.getSmtpsData(query, (resObj1) => {
        if (resObj1.status == '200') {
          const mailData = resObj1.resData.result;
          const toMails = reqBody.toMails ? mailData.toMails + ', ' + reqBody.toMails : mailData.toMails;
          mailData['toMails'] = toMails;
          sendMail(mailData, reqBody, [], (err, resObj) => { });
        } else {
          const mailData = {
            mailServerHost: config.mailServerHost, mailServerPort: config.mailServerPort, fromMail: config.fromMail,
            fromMailPswd: config.fromMailPswd, senderAdrs: config.senderAdrs, toMails: reqBody.toMails ? config.toMails + ', ' + reqBody.toMails : config.toMails,
            serverName: config.serverName, service: config.service
          }
          sendMail(mailData, reqBody, [], (err, resObj) => { });
        }
      });
    } else {
      callback(resObj);
    }
  });
};

const sentAttachMail = (newFldr, uuid, rqBody, files, type, callback) => {
  const reqBody = JSON.parse(rqBody.mailData);
  const attachments = files.map(item => ({ filename: item.filename, path: `${newFldr}/` + item.filename }));
  const query = MailServiceDaoImpl.getSmtpsData(reqBody.cCode);
  MailServiceDao.getSmtpsData(query, (resObj1) => {
    if (resObj1.status == '200') {
      const mailData = resObj1.resData.result;
      const toMails = reqBody.toMails ? mailData.toMails + ', ' + reqBody.toMails : mailData.toMails;
      mailData['toMails'] = toMails;
      mailFunc(mailData, reqBody, attachments, newFldr, uuid, files, type, callback);
      reqBody?.appObj?.toEmail && custMailFunc(mailData, reqBody.appObj);
    } else {
      const mailData = {
        mailServerHost: config.mailServerHost, mailServerPort: config.mailServerPort, fromMail: config.fromMail,
        fromMailPswd: config.fromMailPswd, senderAdrs: config.senderAdrs, toMails: reqBody.toMails ? config.toMails + ', ' + reqBody.toMails : config.toMails,
        serverName: config.serverName, service: config.service
      }
      mailFunc(mailData, reqBody, attachments, newFldr, uuid, files, type, callback);
      reqBody?.appObj?.toEmail && custMailFunc(mailData, reqBody.appObj);
    }
  });
}

module.exports = {
  createMailSmtps, sentMail, sentAttachMail
}

const sendMail = (mailResData, reqBody, attachments, callback) => {
  let mailSub = config.mailType + reqBody.subject;
  let htmlContent = reqBody.content;
  Mail.sendEMail(mailResData, mailSub, htmlContent, attachments, callback);
}

const mailFunc = (mailData, reqBody, attachments, newFldr, uuid, files, type, callback) => {
  sendMail(mailData, reqBody, attachments, (err, resObj) => {
    if (err) {
      logger.error('There was an Error in MailServiceSrvc.js, at mailFunc:' + err);
      callback(SetRes.createFailed({}));
    } else {
      uploadFilesToS3Bucket(newFldr, uuid, reqBody, files, type, async (resObj) => {
        if (resObj?.files?.length) createSentMails(newFldr, uuid, { ...reqBody, ...resObj }, callback);
        else {
          callback(SetRes.createFailed({}));
        }
      });
    }
  });
}

const custMailFunc = (mailData, reqBody) => {
  mailData['toMails'] = reqBody.toEmail;
  sendMail(mailData, reqBody, [], (err, resObj) => {
    if (err) {
      logger.error('There was an Error in MailServiceSrvc.js, at custMailFunc:' + err);
    }
  });
}

const uploadFilesToS3Bucket = async (newFldr, uuid, reqBody, files, type, callback) => {
  if (files.length) {
    const s3fp = (reqBody.cCode + '/' + reqBody.mailType).replace(/\s+/g, '');
    const uplRes = await awsS3bucket.awsS3Upload(s3fp, uuid, type);
    const arr = files.map(item => {
      const prfPath = uplRes ? config.awsS3Bucket + s3fp + '/' + uuid + '/' + item.filename : config.apiDomain + newFldr + '/' + item.filename;
      return { path: prfPath, filename: item.filename, originalname: item.originalname, s3: uplRes }
    });
    uplRes && cs.dltFolder([{ destination: newFldr }]);
    callback({ files: arr, s3fp });
  } else {
    callback({ files: [], s3fp: '' });
  }
}

const createSentMails = (newFldr, uuid, reqBody, callback) => {
  const obj = MailServiceDaoImpl.custCreateMail(uuid, reqBody);
  const createObj = new SentMails(obj);
  MailServiceDao.commCreateFunc(createObj, (resObj) => {
    if (resObj.status !== '200') {
      const s3Files = reqBody.files.filter(item => item.s3 == true);
      if (s3Files.length) s3Files.forEach(async (item) => await awsS3bucket.awsS3Delete(reqBody.s3fp + '/' + uuid + '/' + item.filename));
      else cs.dltFolder([{ destination: newFldr }]);
    }
    callback(resObj);
  });
}