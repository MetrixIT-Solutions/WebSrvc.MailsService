/**
 * Copyright (C) Skillworks IT Solutions - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const MailServiceCtrl = require('../../controllers/MailServiceCtrl');

module.exports.controller = (app) => {

  app.get('/', MailServiceCtrl.apiServerStatus);
  app.post('/cust/create/mail/smtps', MailServiceCtrl.createMailSmtps);
  app.post('/cust/send/mail', MailServiceCtrl.sentMail);
  app.post('/cust/send/attach/mail/:id', MailServiceCtrl.sendAttachMail);
  app.post('/cust/job/apply/mail/:type/:id', MailServiceCtrl.custJobApplyMail);

}
