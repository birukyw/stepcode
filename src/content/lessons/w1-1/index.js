import b3 from './w1.1.3.md?raw';
import { joinWeb } from '../../../utils/webFiles';

const page = (body, title = 'My first page') => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
${body.split('\n').map((l) => (l ? `  ${l}` : l)).join('\n')}

  <script src="script.js"></script>
</body>
</html>
`;

export default {
  lessons: {
    'w1.1.3': {
      body: b3,
      starter: {
        web: joinWeb({
          html: page('<h1>Hello, web!</h1>\n<p>This page lives in my browser.</p>'),
          css: '/* Rules for how the page looks go here. */\n',
          js: '',
        }),
      },
    },
  },
};
