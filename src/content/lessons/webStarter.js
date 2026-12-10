import { joinWeb } from '../../utils/webFiles';

// A whole page around some body lines, linked to style.css and script.js: the frame every web starter uses.
export const page = (body, title = 'My page', lang = 'en') => `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
${body.split('\n').map((l) => (l ? `  ${l}` : l)).join('\n')}

  <script src="script.js"></script>
</body>
</html>
`;

// A three-file program: that page plus style.css and script.js.
export const web = (body, css = '', js = '', title) => joinWeb({ html: page(body, title), css, js });
