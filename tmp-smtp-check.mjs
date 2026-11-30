import nodemailer from 'nodemailer';
import fs from 'node:fs';

const env = Object.fromEntries(
  fs.readFileSync('.env', 'utf8')
    .split(/\r?\n/)
    .filter(line => line && !line.trim().startsWith('#') && line.includes('='))
    .map(line => {
      const i = line.indexOf('=');
      let v = line.slice(i + 1).trim();
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
        v = v.slice(1, -1);
      }
      return [line.slice(0, i).trim(), v];
    })
);

const host = env.SMTP_HOST || 'smtp.hostinger.com';
const port = Number(env.SMTP_PORT || 465);
const user = env.SMTP_USER;
const pass = env.SMTP_PASS;

console.log({
  host,
  port,
  secure: port === 465,
  userSet: Boolean(user),
  passSet: Boolean(pass),
  from: env.MAIL_FROM_EMAIL
});

const transporter = nodemailer.createTransport({
  host,
  port,
  secure: port === 465,
  auth: { user, pass }
});

try {
  await transporter.verify();
  console.log('VERIFY_OK');
} catch (error) {
  console.log('VERIFY_FAIL');
  console.log('name:', error?.name);
  console.log('code:', error?.code);
  console.log('command:', error?.command);
  console.log('responseCode:', error?.responseCode);
  console.log('message:', String(error?.message || error).slice(0, 200));
}
