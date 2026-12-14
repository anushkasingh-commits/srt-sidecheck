import {readFileSync,writeFileSync} from 'node:fs';
const cli = readFileSync('sidecheck.mjs','utf8').replaceAll('\r\n','\n');
const validator = cli.slice(cli.indexOf('const timing'),cli.indexOf('const usage')).replace('export function','function');
if(!validator.includes('function validate(')) throw Error('Validator missing');
const html = readFileSync('page.template.html','utf8').replaceAll('\r\n','\n');
writeFileSync('docs/index.html',html.replace('/* VALIDATOR */',()=>validator.trimEnd()));
