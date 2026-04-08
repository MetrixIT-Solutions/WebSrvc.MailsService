/**
 * Copyright (C) Skillworks IT Solutions - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

var fs = require('fs');
var multer = require('multer');
var {v4: uuidv4} = require('uuid');

const MailServiceCtrlVldtns = require('./MailServiceCtrlVldtns');
const MailServiceSrvc = require('../services/MailServiceSrvc');
const logger = require('../lib/logger');

const SetRes = require('../SetRes');
const util = require('../lib/util');
const cs = require('../services/CommonSrvc');

const apiServerStatus = (req, res) => {
  const resObj = SetRes.apiServerStatus();
  util.sendApiResponse(res, resObj);
}

const createMailSmtps = (req, res, next) => {
  const custSupVald = MailServiceCtrlVldtns.createMailSmtpsValid(req);
  if (custSupVald.flag) {
    MailServiceSrvc.createMailSmtps(req.body, (resobj) => {
      util.sendApiResponse(res, resobj);
    });
  } else util.sendApiResponse(res, custSupVald.result);
}

const sentMail = (req, res, next) => {
  const custSupVald = MailServiceCtrlVldtns.sentMailValid(req);
  if (custSupVald.flag) {
    MailServiceSrvc.sentMail(req.body, (resobj) => {
      util.sendApiResponse(res, resobj);
    });
  } else util.sendApiResponse(res, custSupVald.result);
}

var storage = multer.diskStorage({
  destination: async (req, file, callback) => {
    var uplLoc = 'assets/files/joinus/' + req.params.id;
    if (!fs.existsSync(uplLoc)) {
      fs.mkdirSync(uplLoc);
    }
    callback(null, uplLoc);
  },
  filename: (req, file, callback) => {
    const rfname = cs.getCurDtTmName();
    const newFileName = (`${rfname}-${file.originalname}`).replace(/\s+/g, ''); // Rename file
    callback(null, newFileName);
  }
});
var upload = multer({ storage }).array('files', 10);
const sendAttachMail = (req, res, next) => {
  upload(req, res, (err) => {
    if (err) {
      logger.error('Multer error:' + err);
      util.sendApiResponse(res, SetRes.unKnownErr());
    } else {
      const uuid = uuidv4();
      var oldFldr = 'assets/files/joinus/' + req.params.id;
      var newFldr = 'assets/files/joinus/' + uuid;
      const custSupVald = MailServiceCtrlVldtns.sentAttachMailValid(req);
      if (custSupVald.flag) {
        fs.rename(oldFldr, newFldr, (err1) => {
          if (err1) logger.error('There was an Error in MailServiceCtrl.js, at sentAttachMail function:' + err1);
          MailServiceSrvc.sentAttachMail(!err1 ? newFldr : oldFldr, !err1 ? uuid : req.params.id, req.body, req.files, 'joinus', (resobj) => {
            util.sendApiResponse(res, resobj);
          });
        });
      } else {
        util.sendApiRes(res, custSupVald.result);
        cs.dltFolder([{ destination: oldFldr }]);
      }
    }
  });
}

var storage = multer.diskStorage({
  destination: async (req, file, callback) => {
    var uplLoc1 = 'assets/files/' + req.params.type;
    var uplLoc = 'assets/files/' + req.params.type + '/' + req.params.id;
    if(!fs.existsSync(uplLoc1)) {
      fs.mkdirSync(uplLoc1);
      fs.mkdirSync(uplLoc);
    } else if (!fs.existsSync(uplLoc)) {
      fs.mkdirSync(uplLoc);
    }
    callback(null, uplLoc);
  },
  filename: (req, file, callback) => {
    const rfname = cs.getCurDtTmName();
    const newFileName = (`${rfname}-${file.originalname}`).replace(/\s+/g, ''); // Rename file
    callback(null, newFileName);
  }
});
var upload1 = multer({ storage }).array('files', 10);

const custJobApplyMail = (req, res, next) => {
  upload1(req, res, (err) => {
    if (err) {
      logger.error('Multer error:' + err);
      util.sendApiResponse(res, SetRes.unKnownErr());
    } else {
      const uuid = uuidv4();
      var oldFldr = `assets/files/${req.params.type}/${req.params.id}`;
      var newFldr = `assets/files/${req.params.type}/${uuid}`;
      const custSupVald = MailServiceCtrlVldtns.sentAttachMailValid(req);
      if (custSupVald.flag) {
        fs.rename(oldFldr, newFldr, (err1) => {
          if (err1) logger.error('There was an Error in MailServiceCtrl.js, at custJobApplyMail function:' + err1);
          MailServiceSrvc.sentAttachMail(!err1 ? newFldr : oldFldr, !err1 ? uuid : req.params.id, req.body, req.files, req.params.type, (resobj) => {
            util.sendApiResponse(res, resobj);
          });
        });
      } else {
        util.sendApiRes(res, custSupVald.result);
        cs.dltFolder([{ destination: oldFldr }]);
      }
    }
  });
}
module.exports = {
  apiServerStatus, createMailSmtps, sentMail, sendAttachMail, custJobApplyMail
};
