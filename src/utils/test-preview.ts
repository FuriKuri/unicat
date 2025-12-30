import { truncatePreview } from './text';

console.log(`short: "${truncatePreview('short')}"`);
console.log(
  `long: "${truncatePreview('this is a very long message that should be truncated')}"`
);
console.log(`newline: "${truncatePreview('line 1\nline 2')}"`);
console.log(
  `long newline: "${truncatePreview('this is a very long message\nthat should be truncated')}"`
);
console.log(`empty: "${truncatePreview('')}"`);
