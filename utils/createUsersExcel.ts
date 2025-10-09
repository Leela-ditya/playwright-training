
const XLSX = require('xlsx');
const path = require('path');

const data = [
  { username: 'standard_user', password: 'secret_sauce', testcasename: 'Standard User Login' },
  { username: 'locked_out_user', password: 'secret_sauce', testcasename: 'Locked Out User Login' },
  { username: 'problem_user', password: 'secret_sauce', testcasename: 'Problem User Login' },
  { username: 'performance_glitch_user', password: 'secret_sauce', testcasename: 'Performance Glitch Login' }
];

const workbook = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(data), 'Sheet1');
XLSX.writeFile(workbook, path.resolve(__dirname, '..', '..', 'test-data', 'users.xlsx'));

console.log('users.xlsx created.');