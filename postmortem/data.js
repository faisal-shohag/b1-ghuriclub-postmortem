// All teaching text lives here. Edit this file to change what students read.

const TAGS = {
  html: 'The root of the page. Everything else sits inside it.',
  head: 'Information about the page: title, fonts, styles. Visitors do not see it directly.',
  meta: 'A small fact about the page, such as its text encoding or how it scales on phones.',
  title: 'The text on the browser tab and in search results.',
  link: 'Connects another file to the page, usually a stylesheet, a font or an icon.',
  style: 'CSS written inside the HTML file. This is called internal CSS.',
  script: 'JavaScript for the page. It adds behaviour.',
  body: 'Everything the visitor can see.',
  header: 'The top part of a page or section. Often holds the logo and navigation.',
  nav: 'A group of important links. Screen readers can jump straight to it.',
  main: 'The main content. Use it once per page.',
  section: 'A part of the page about one topic, normally with its own heading.',
  article: 'A piece that makes sense on its own, such as a card, a post or a product.',
  footer: 'The bottom part of a page: contact details, small links, copyright.',
  div: 'A plain box with no meaning. Use it to group things for layout.',
  span: 'A plain wrapper for a few words inside a line of text.',
  h1: 'The main heading of the page. Use one.',
  h2: 'The heading of a section.',
  h3: 'A smaller heading inside a section.',
  p: 'A paragraph of text.',
  strong: 'Important text. Browsers show it bold.',
  em: 'Text you would stress when speaking. Browsers show it in italics.',
  mark: 'Highlighted text, like using a marker pen.',
  br: 'A line break inside text. Do not use it to make space between blocks.',
  a: 'A link. It goes to another page, a file, an email address or a place on this page.',
  img: 'A picture. It has no closing tag.',
  ul: 'A list where order does not matter. Shows bullets.',
  ol: 'A list where order matters. Shows numbers.',
  li: 'One item in a list.',
  dl: 'A list of names and their descriptions.',
  dt: 'The name in a description list.',
  dd: 'The description that belongs to the name above it.',
  time: 'A date or time that computers can read too.',
  button: 'Something you press to make an action happen. For going to a page, use a link.',
  video: 'Plays a video file.',
  audio: 'Plays a sound file.',
  iframe: 'A window that shows another website inside yours. Maps and YouTube use it.',
  form: 'Collects answers from the visitor and sends them together.',
  label: 'The name of a form field. Clicking it moves the cursor into the field.',
  input: 'One form field. Its type decides what it looks like and accepts.',
  select: 'A dropdown menu.',
  option: 'One choice inside a dropdown menu.',
  textarea: 'A text box with several lines.',
  fieldset: 'Groups fields that answer one question together.',
  legend: 'The question or title of a fieldset.',
  output: 'A place where the page writes a result.',
  code: 'Text that is computer code.',
  pre: 'Text that keeps its spaces and line breaks exactly as typed.',
  address: 'Contact details.'
};

// What each line in the head does: [selector, short label, explanation]
const HEAD_NOTES = [
  ['meta[charset]', 'letters', 'Tells the browser which letters the file uses. UTF-8 covers English, Bangla and the ৳ sign. Put it first.'],
  ['meta[name=viewport]', 'phone size', 'Makes the page fit the phone screen. Without it, phones show a tiny desktop page.'],
  ['meta[name=description]', 'search text', 'One or two sentences about the page. Search engines often show it under the title.'],
  ['title', 'tab name', 'The name on the browser tab, in bookmarks and in search results.'],
  ['link[rel=icon]', 'tab icon', 'The small picture on the browser tab.'],
  ['link[rel=preconnect]', 'faster fonts', 'Opens the connection to the font server early, so the font arrives sooner.'],
  ['link[rel=stylesheet][href*="fonts"]', 'web font', 'Loads the fonts from Google Fonts.'],
  ['link[rel=stylesheet]', 'CSS file', 'Loads a CSS file. This is external CSS.'],
  ['head style', 'page CSS', 'CSS written inside this HTML file. This is internal CSS.']
];

const ATTRS = {
  class: 'A name you can reuse on many elements, so CSS can style them together.',
  id: 'A name used once per page. Links can jump to it with #name.',
  href: 'Where the link goes.',
  src: 'The file to load.',
  alt: 'Words that describe the picture. Leave it empty when the picture is decoration.',
  type: 'What kind of field or button this is.',
  name: 'The key for this answer when the form is sent.',
  value: 'The answer that is sent when this choice is picked.',
  for: 'The id of the field this label belongs to.',
  required: 'The form cannot be sent while this is empty.',
  placeholder: 'A faint example inside an empty field. It does not replace a label.',
  autocomplete: 'Tells the browser what it can fill in for the visitor.',
  checked: 'This choice is picked from the start.',
  rows: 'How many lines tall the box is.',
  controls: 'Shows play, pause and volume buttons.',
  muted: 'Starts without sound.',
  loop: 'Starts again when it ends.',
  playsinline: 'Plays in place on phones, not full screen.',
  poster: 'The picture shown before the video plays.',
  loading: 'With "lazy", the browser waits until you scroll near it.',
  title: 'A name for the frame, read by screen readers.',
  target: 'With "_blank", the link opens in a new tab.',
  rel: 'What the other file or page is for. "stylesheet" is CSS, "icon" is the tab picture, "noopener" keeps new tabs safe.',
  charset: 'The set of letters the file uses. UTF-8 has them all.',
  'meta name': 'Which fact this tag gives.',
  content: 'The fact itself.',
  crossorigin: 'The file comes from another site, without sending any login data.',
  lang: 'The language of the text, so it is pronounced correctly.',
  datetime: 'The date in a form computers understand.',
  style: 'CSS for this one element only. This is called inline CSS.',
  role: 'Tells screen readers what this element does.',
  'aria-label': 'A name that only screen readers read.'
};

const PROMPT_WHY = {
  Job: 'Say exactly which section you want and which tools to use.',
  Content: 'Give the real words. If you leave them out, AI invents them.',
  Layout: 'Describe where things sit, on phone and on desktop.',
  Style: 'Describe the look in plain words. You do not need exact sizes. After the first answer, ask for small changes, such as "make the heading bigger".',
  Rules: 'Set limits you can check afterwards.'
};

// Order here is the order of the Previous and Next buttons.
const SECTIONS = {
  page: {
    name: 'Whole page',
    lesson: {
      what: 'A web page has two parts. The head tells the browser about the page. The body holds everything the visitor sees, one section after another.',
      why: [
        'The head sets the tab name, the letters, the phone size and the CSS. Without it, the page can look broken.',
        'Visitors scan a page. Clear sections help them find an answer fast.',
        'Search engines and screen readers use the same structure to understand the page.',
        'You can build and fix one section without breaking the others.'
      ],
      has: [
        'A head with meta charset, viewport, title, description and CSS links',
        'A body with everything below',
        'A header with the logo and links',
        'A main with all the sections',
        'A footer with contact details'
      ],
      steps: [
        'Write html, head and body.',
        'Fill the head: charset, viewport and title first, then the CSS links.',
        'Write the order of the sections on paper.',
        'Write header, main and footer.',
        'Add one section tag per topic, each with a heading.',
        'Style only after all the HTML is there.'
      ],
      mistake: 'Using div for everything. Then nobody can tell which part is the menu and which is the content.'
    },
    inside: 'The full HTML file. The head is on the left: visitors do not see it, but the browser needs it. The body is on the right: one header, one main and one footer. Main holds eight sections, one topic each. Click a section to see how visitors see it.',
    prompt: {
      Job: 'Write the HTML skeleton of a one-page website for a kite club. HTML only, no CSS yet.',
      Content: 'Head: charset, viewport, title, description, icon and a link to site.css. Sections in this order: hero, story, kites, calendar, media, workshops, join, diary.',
      Layout: 'Use header, main and footer. Put every section inside main, and give each one an id and an h2. The hero gets the h1.',
      Style: 'Indent with two spaces. Add a short comment above each section.',
      Rules: 'Use semantic tags. Use one h1 only. Do not use a div where a semantic tag fits. After the code, explain each tag in one line.'
    },
    weak: 'Make a website for a kite club.',
    checks: ['Does the head have charset, viewport and a clear title?', 'Count the h1 tags. There should be one.', 'Every opening tag has a closing tag, except meta, link, img, input and br.', 'Open the file in a browser without CSS. Does the order still make sense?']
  },
  nav: {
    name: 'Navbar',
    lesson: {
      what: 'The navbar is the row of links at the top. It shows where you are and where you can go.',
      why: [
        'It is on every page, so visitors look there first when they are lost.',
        'It shows what the site offers before anyone scrolls.',
        'Without it, people must scroll through everything to find one thing.'
      ],
      has: [
        'Logo that links to the top or home page',
        '4 to 6 short links',
        'Sometimes one button for the main action'
      ],
      steps: [
        'Put the logo and a list of links inside header and nav.',
        'Use display: flex to place them on one row.',
        'Use justify-content: space-between to push them apart.',
        'Use position: sticky to keep the bar in view.'
      ],
      mistake: 'Too many links. When everything is in the menu, nothing is easy to find.'
    },
    inside: 'A header with one row inside: a logo link and a nav. The nav holds a list of links. Flexbox pushes the logo and the links to opposite ends.',
    prompt: {
      Job: 'Build a navbar for my kite club site with plain HTML and CSS.',
      Content: 'Logo text "Ghuri Club". Links: Story, Kites, Calendar, Join, and Safety rules. The first four jump to sections. Safety rules opens rules.html.',
      Layout: 'Logo on the left, links on the right, on one line with Flexbox. The bar stays at the top when I scroll. On phones, hide the links.',
      Style: 'Dark navy background, white text. When I hover a link, show a thin yellow line under it.',
      Rules: 'Use header, nav, ul, li and a. Show a clear focus ring for keyboard users. No JavaScript.'
    },
    weak: 'Create a nice navbar.',
    checks: ['Press Tab. Can you see which link is selected?', 'Click every link. Does it land in the right place?', 'Find position: sticky, then remove it. What changes when you scroll?']
  },
  hero: {
    name: 'Hero banner',
    lesson: {
      what: 'The hero is the first big section. Visitors see it before they scroll.',
      why: [
        'It tells people in a few seconds what the site is about.',
        'It helps them decide to stay or leave.',
        'It shows the one thing you want them to do next.'
      ],
      has: [
        'One clear heading (h1)',
        'One sentence that explains more',
        'One main button',
        'A picture that fits the topic'
      ],
      steps: [
        'Write the heading. Say what you offer in plain words.',
        'Add one sentence and one main button.',
        'Use Flexbox to place the text in the middle of the height.',
        'Add the picture last.'
      ],
      mistake: 'A heading like "Welcome to our website". It does not say what the site is for.'
    },
    inside: 'One big heading, one sentence and two actions. The kites and rooftops are pictures placed with position: absolute, so they do not push the text.',
    prompt: {
      Job: 'Build a hero section for a kite club with HTML and CSS Flexbox.',
      Content: 'Heading: "Fly a paper kite over Old Dhaka". Text: "Build your own kite in January, then fly it from our rooftop at Shakrain." Link: "Save my spot". Button: "Release a kite".',
      Layout: 'Text on the left, vertically centred, filling the first screen. Three kite images on the right. On phones show one kite, top right.',
      Style: 'Bright blue background, white text, yellow main button. Make the heading very big and bold, and smaller on phones. Friendly and playful, like a kite festival.',
      Rules: 'Kites sway slowly with a CSS animation. Turn it off for prefers-reduced-motion. No libraries.'
    },
    weak: 'Make a cool animated hero section.',
    checks: ['Make the window narrow. Does any kite cover the text?', 'Is "Save my spot" a link and "Release a kite" a button? Why?', 'Delete position: absolute from one kite. What moves?']
  },
  story: {
    name: 'Story text',
    lesson: {
      what: 'The story section, often called About, explains the topic in words.',
      why: [
        'It answers "What is this?" and "Why should I care?"',
        'Real details help visitors trust you.',
        'Search engines read this text to learn what the page is about.'
      ],
      has: [
        'One heading',
        'Short paragraphs',
        'Lists for materials and steps',
        'A picture',
        'A link to learn more'
      ],
      steps: [
        'Write the heading and two short paragraphs.',
        'Turn long sentences with many items into a list.',
        'Use ul when order does not matter and ol for steps.',
        'Set a readable font size and line height.'
      ],
      mistake: 'One long block of text. Most people skip it.'
    },
    inside: 'Headings, paragraphs, two kinds of list, a picture and a link. This is what most of the web is made of.',
    prompt: {
      Job: 'Write the HTML and CSS for a text section about the Shakrain kite festival.',
      Content: 'Heading: "One day a year, the sky fills up". Two short paragraphs, a bullet list of 3 materials, and a numbered list of 3 launch steps. Link to the Wikipedia page for Shakrain.',
      Layout: 'Two columns on desktop: heading and a picture left, text right. One column on phones. Leave plenty of space between the columns.',
      Style: 'Dark text on white, easy to read, with some space between the lines. Highlight one phrase in yellow, like a marker pen.',
      Rules: 'Use strong, em and mark only where the meaning fits. Do not invent facts. Tell me which facts I should check.'
    },
    weak: 'Write something about a kite festival.',
    checks: ['Check the date and every fact in a second source.', 'Why is one list ul and the other ol?', 'Does the Wikipedia link open the right page?']
  },
  kites: {
    name: 'Kite cards',
    lesson: {
      what: 'A card section shows several similar items side by side. Each card is one item.',
      why: [
        'Visitors can compare items quickly.',
        'Every card has the same shape, so people learn it once.',
        'Shops, blogs and course sites all use cards to show their items.'
      ],
      has: [
        'Picture',
        'Name',
        'One short sentence',
        'Price or other key fact',
        'One link or button'
      ],
      steps: [
        'Build one card with an article tag.',
        'Style it until it looks right.',
        'Copy it for the other items and change the words.',
        'Put all cards in a grid.'
      ],
      mistake: 'Cards with different parts in a different order. Then they are hard to compare.'
    },
    inside: 'Four articles with the same shape: picture, name, sentence, price, link. One set of CSS rules styles all four.',
    prompt: {
      Job: 'Build a row of four product cards with HTML and CSS.',
      Content: 'Petkati ৳40, Chandiyal ৳50, Chokhdar ৳50, Maladar ৳60. Each card has an image, a name in English and Bangla, one sentence, the price and a "Choose" link.',
      Layout: 'CSS Grid. One card per row on phones, two on tablets, four on desktop. Price and link line up at the bottom of every card.',
      Style: 'White cards on a light blue background, with round corners, a soft shadow and enough space inside. On hover the card moves up a little.',
      Rules: 'Each card is an article with one h3. Write useful alt text. Repeat the same class on all four cards.'
    },
    weak: 'Make product cards with hover effect.',
    checks: ['Make one sentence much longer. Do the prices still line up?', 'Read each alt text with your eyes closed. Can you picture the kite?', 'Find the padding, border and margin of one card in DevTools.']
  },
  calendar: {
    name: 'Calendar',
    lesson: {
      what: 'A calendar or schedule section shows when things happen.',
      why: [
        'Visitors who want to come need the date first.',
        'A month grid shows busy days faster than a paragraph.',
        'Clear dates mean fewer people have to ask you.'
      ],
      has: [
        'Month and year',
        'One box for each day',
        'A different colour for event days',
        'A list that explains each event'
      ],
      steps: [
        'Write an ordered list with one item per day.',
        'Make 7 equal columns with CSS Grid.',
        'Move day 1 to the right weekday.',
        'Give event days a class with another colour.'
      ],
      mistake: 'Using only colour to show an event. Always write the event in words too.'
    },
    inside: 'An ordered list with 31 items in a seven-column grid. The first day is moved to column 6, because 1 January 2027 is a Friday.',
    prompt: {
      Job: 'Build a one-month calendar with HTML and CSS Grid.',
      Content: 'January 2027. Weeks start on Sunday, and day 1 is a Friday. Mark days 8, 9 and 12 as busy, and day 14 as the festival.',
      Layout: 'Seven equal columns with a small gap. Every day is a square. Event list on the right on desktop, below on phones.',
      Style: 'Light blue boxes with round corners for normal days. Busy days in strong blue with white text. The festival day in yellow, so it stands out most.',
      Rules: 'Use one ordered list with one item for each day. No table and no empty boxes. Put day 1 under the right weekday.'
    },
    weak: 'Make a calendar.',
    checks: ['Check a real calendar. Is 14 January 2027 a Thursday?', 'Count the columns. What happens with repeat(5, 1fr)?', 'Can you turn this into February without help?']
  },
  media: {
    name: 'Video, sound and map',
    lesson: {
      what: 'The media section shows the topic with video, sound and a map.',
      why: [
        'A short clip can show what is hard to explain in words.',
        'A map tells people where to go.',
        'Real pictures and sound make the place feel real.'
      ],
      has: [
        'A video with play controls',
        'An audio player',
        'A map inside an iframe',
        'A short heading for each one'
      ],
      steps: [
        'Add the video and audio tags with controls.',
        'Copy the embed code from a map site and paste the iframe.',
        'Give the iframe a title.',
        'Use a grid with two columns on wide screens.'
      ],
      mistake: 'Sound that starts on its own. Many visitors close the page at once.'
    },
    inside: 'A video file, an audio file and an iframe. The first two are our own files. The iframe shows a live page from OpenStreetMap.',
    prompt: {
      Job: 'Build a media section with a video, an audio player and an embedded map. Plain HTML and CSS.',
      Content: 'Video: assets/kites.mp4 with poster assets/kites.jpg. Audio: assets/wind.mp3. Map: an OpenStreetMap embed of Old Dhaka.',
      Layout: 'Two equal columns on tablets and desktop, one column on phones. Video and map have the same wide shape.',
      Style: 'Dark navy background and white text, a little like a cinema. Round corners on the video and the map.',
      Rules: 'Show controls. Do not autoplay sound. Give the iframe a title. Load the map lazily.'
    },
    weak: 'Add a video and a map.',
    checks: ['Press play on both. Do the files load?', 'Is there anything that makes noise without asking?', 'Resize the window. Do the video and map keep their shape?']
  },
  workshops: {
    name: 'Workshops in Tailwind',
    lesson: {
      what: 'This is an offer section, often called Services. It lists what people can book or buy.',
      why: [
        'It turns interest into action. Each offer has its own button.',
        'It answers "What do I get?" and "When?"',
        'Visitors can choose without calling or writing to you.'
      ],
      has: [
        'A heading',
        'One card for each offer',
        'Date or price',
        'One sentence about what you get',
        'A booking button'
      ],
      steps: [
        'Write a list with one item per offer.',
        'Add Tailwind classes to one card until it looks right.',
        'Copy the same classes to the other cards.',
        'Add md: and lg: classes for more columns on wide screens.'
      ],
      mistake: 'Buttons that only say "Click here". Say what happens, such as "Book first flight".'
    },
    inside: 'The same card idea as the kites, but styled with Tailwind classes in the HTML. There is no custom CSS for this section.',
    prompt: {
      Job: 'Build a workshop list with HTML and Tailwind CSS v4 classes only.',
      Content: 'Three workshops: Paper and bamboo (8 January, 3 pm), Tails and strings (9 January, 3 pm), First flight (12 January, 4 pm). Each has a date, a title, one sentence and a booking link.',
      Layout: 'A grid with one card per row on phones, two on tablets and three on desktop. Booking links line up at the bottom of the cards.',
      Style: 'Warm yellow background. White cards with round corners, a soft shadow and enough space inside. Dark buttons with white text.',
      Rules: 'No custom CSS. Use only the normal Tailwind classes, no values in square brackets. After the code, list each class with the CSS it writes.'
    },
    weak: 'Make Tailwind cards.',
    checks: ['Pick five classes and write their CSS by hand. Then compare in Try it, under Practice.', 'Which class pushes the link to the bottom?', 'Which classes only work on wide screens?']
  },
  join: {
    name: 'Join form',
    lesson: {
      what: 'The form section is where a visitor gives you their details: to join, order or ask.',
      why: [
        'It is the goal of many pages. All other sections lead here.',
        'It turns a visitor into a member or customer.',
        'If the form is hard, people leave, even if they liked the page.'
      ],
      has: [
        'A label for every field',
        'Only the fields you need',
        'A clear button',
        'A message after sending'
      ],
      steps: [
        'Write a form tag with one label and one input for each question.',
        'Choose the right input type, such as email.',
        'Add required to the fields you must have.',
        'Add a submit button that names the action.'
      ],
      mistake: 'Asking for too much. Every extra field gives people a reason to stop.'
    },
    inside: 'Six questions, each with a label and the right kind of field. The browser checks the answers before the form is sent.',
    prompt: {
      Job: 'Build a sign-up form for a kite club with HTML and CSS.',
      Content: 'Fields: name, email, kite (dropdown with 4 options), flown before (2 radio choices), note (textarea), a checkbox for the safety rules, and a "Save my spot" button.',
      Layout: 'One field per line, label above the field. On desktop, the heading sits on the left and the form on the right.',
      Style: 'The form sits on a white card with round corners and a soft shadow. Fields are big enough to tap on a phone and have a thin grey border. The button is yellow and easy to see.',
      Rules: 'Every field has a label joined with for and id. Name, email and checkbox are required. Use the right input types. No JavaScript validation.'
    },
    weak: 'Create a contact form.',
    checks: ['Click each label. Does the cursor jump into its field?', 'Type "abc" as an email and submit. What does the browser say?', 'Fill in the whole form using only the keyboard.']
  },
  diary: {
    name: 'Diary and Git',
    lesson: {
      what: 'This section shows how the project was made: its saved steps (commits) and its README.',
      why: [
        'It shows that a site grows in small steps, not all at once.',
        'A README lets other people run and understand your project.',
        'Employers and teammates often look at your GitHub before your site.'
      ],
      has: [
        'Commit messages that say what changed',
        'A README with name, purpose and how to run it'
      ],
      steps: [
        'Run git init in your project folder.',
        'Finish one small part of the site.',
        'Save it with git add and git commit.',
        'Send it to GitHub with git push.',
        'Write the README.'
      ],
      mistake: 'One huge commit called "update". Nobody can tell what changed.'
    },
    inside: 'A list of commit messages and a README file shown as code. Every line on the left is one small saved step.',
    prompt: {
      Job: 'Write a README.md for my practice website and suggest small Git commits.',
      Content: 'Project: Ghuri Club, a one-page kite club site made with HTML, CSS and a little Tailwind. To run it, open index.html.',
      Layout: 'README order: title, one-sentence description, how to run it, tools used.',
      Style: 'Plain Markdown, short sentences, no badges.',
      Rules: 'Suggest 5 commit messages that start with a verb. Give me the exact Git commands for the first one, and explain each command in one line.'
    },
    weak: 'Write a README.',
    checks: ['Follow the README on a different folder. Does it work?', 'Run git status before and after git add. What changed?', 'Does each commit message say what changed?']
  },
  footer: {
    name: 'Footer and responsive layout',
    lesson: {
      what: 'The footer is the last section of every page. It holds contact details and useful links.',
      why: [
        'People scroll to the bottom to find contact details.',
        'It gives visitors a next step when the page ends.',
        'It is the same on every page, so it is a safe place for rules and copyright.'
      ],
      has: [
        'Name of the site',
        'Contact details',
        'A few important links',
        'Often copyright and social links'
      ],
      steps: [
        'Use a footer tag after main.',
        'Put contact details in an address tag.',
        'Start with one column for phones.',
        'Add a media query with three columns for wide screens.'
      ],
      mistake: 'Tiny links close together. They are hard to tap on a phone.'
    },
    inside: 'A short closing block with links and contact details. It is one column on phones and three on wider screens, like the rest of the page.',
    prompt: {
      Job: 'Build a responsive footer with HTML and CSS Grid.',
      Content: 'Club name with one sentence. Links: Back to top, Kites, Safety rules. Contact: Old Dhaka, Bangladesh, hello@ghuri.example.',
      Layout: 'Mobile first: one column. On wider screens, three columns, with the club name in the widest one.',
      Style: 'Dark navy background, white text, the same colours as the navbar. Leave some space at the top so it does not feel crowded.',
      Rules: 'Use footer and address. Write only one media query. Links need enough space to tap on a phone.'
    },
    weak: 'Make my footer responsive.',
    checks: ['Test it on a phone, a tablet and a desktop size.', 'Is there any sideways scroll on the phone size?', 'Write the media query again from memory.']
  }
};

// [id, title, section, [short answer, ...points to remember], code]
const TOPICS = [
  ['1.2-1', 'Web and HTML: first HTML file, page structure', 'page', ['An HTML file is a text file that tells the browser what is on the page.', 'The file name ends in .html.', 'head holds facts about the page. body holds what people see.', 'Double-click the file to open it in a browser.'], '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <title>My page</title>\n</head>\n<body>\n  <h1>Hello</h1>\n</body>\n</html>'],
  ['1.2-2', 'HTML text: headings, paragraphs, formatting tags', 'story', ['Headings give a page its outline. Paragraphs hold the text.', 'h1 is the main heading. h2 starts a section. h3 to h6 go one level deeper each time.', 'Choose a heading by meaning, not by size. Do not skip a level.', 'strong means important. b only looks bold.', 'em means stress. i only looks italic.', 'mark highlights. u underlines. small is a side note. del is removed text.', 'Practice: Text tags, one by one.'], '<h2>What you need</h2>\n<h3>Paper</h3>\n<p>Fly on <strong>14 January</strong>.</p>\n<p>Price: <del>৳50</del> ৳40</p>\n<p><small>Prices for members only.</small></p>'],
  ['1.2-3', 'HTML essentials: lists, links, images, buttons', 'story', ['Lists group items, links go somewhere, images show, buttons do something.', 'ul: order does not matter. ol: steps in order.', 'Every image needs alt text, for people who cannot see it.', 'Going to a page? Use a link. Doing an action? Use a button.'], '<a href="rules.html">Safety rules</a>\n<img src="kite.svg" alt="Pink paper kite">\n<button type="button">Release</button>'],
  ['1.2-4', 'HTML forms: input types, select, option, form UI', 'join', ['The type of an input decides what it accepts.', 'type="email" checks for an @ sign.', 'type="date" opens a date picker.', 'select with option makes a dropdown.'], '<input type="email">\n<select>\n  <option>Petkati</option>\n</select>'],
  ['1.2-5', 'The DOM: how the browser turns HTML into a tree', 'page', ['The DOM is the tree the browser builds from your HTML.', 'A tag inside another tag is its child.', 'CSS and JavaScript work on this tree, not on your file.', 'Type HTML in Try it, under Practice and watch the tree grow.'], 'body\n  header\n    nav\n  main\n    section\n  footer'],
  ['1.2-6', 'CSS basics: inline, internal, external styles', 'page', ['There are three places to write CSS.', 'External: a .css file, joined with link. Many pages can share it. Best for most projects.', 'Internal: a style tag in the head. Works for one page. This page does this.', 'Inline: a style attribute on one tag. Use it rarely.', 'Same selector in two places? The last one wins. Inline beats both.', 'Practice: One style, three places.'], '<link rel="stylesheet" href="site.css">\n<style> p { color: navy; } </style>\n<p style="margin-top: 16px;">'],
  ['1.2-7', 'CSS selectors: tag, class, id, universal, combined', 'story', ['A selector chooses which elements get a style.', 'Tag: p. Class: .card. Id: #festival. Everything: *.', '.card p means every p inside a .card.', 'When rules disagree, id beats class and class beats tag.'], 'p { }            /* tag */\n.card { }        /* class */\n#festival { }    /* id */\n* { }            /* everything */\n.card p { }      /* p inside .card */'],
  ['1.2-8', 'CSS box model: margin, padding, border, width, height', 'kites', ['Every element is a box with four layers.', 'From inside to outside: content, padding, border, margin.', 'width is how wide the box is. height is how tall it is.', 'Usually leave height out. Then the box grows with its text.', 'min-height sets the smallest height but still lets the box grow.', 'box-sizing: border-box makes width and height include padding and border.', 'Practice: Box model sliders.'], '.card {\n  width: 280px;\n  min-height: 200px;\n  padding: 24px;\n  border: 1px solid #d9e4f2;\n  margin: 16px;\n}'],
  ['1.2-9', 'CSS styling: font, background', 'story', ['Font properties style the letters. Background styles what is behind them.', 'font-family is the font. Write a second one in case the first is missing.', 'font-size is the size. font-weight is the thickness. line-height is the space between lines.', 'background-color fills the box with one colour.', 'background-image puts a picture behind the content.', 'background-size: cover fills the whole box. no-repeat shows the picture once.', 'Keep the text easy to read: dark on light, or light on dark.', 'Practice: Font and background.'], 'body {\n  font-family: "Anek Bangla", sans-serif;\n  line-height: 1.5;\n}\n.banner {\n  background-color: navy;\n  background-image: url(assets/kites.jpg);\n  background-size: cover;\n  background-repeat: no-repeat;\n}'],
  ['1.2-10', 'CSS display, visibility, box-shadow', 'kites', ['display decides how a box sits next to others.', 'block: takes its own line. width and height work. Examples: div, p, h1.', 'inline: stays in the line of text. width and height do nothing. Examples: a, span, strong.', 'inline-block: stays in the line, and width and height work. The yellow button uses it.', 'none: removes the element and its space.', 'visibility: hidden hides the element but keeps its space.', 'box-shadow order: sideways, down, blur, colour. The kite cards have one.', 'Practice: Display, visibility and shadow.'], '.a { display: block; }\n.b { display: inline-block; }\n.c { display: none; }\n.d { visibility: hidden; }\n.e { box-shadow: 0 8px 24px lightgray; }'],
  ['1.2-11', 'Module summary and practice task', 'page', ['You can now build and style a simple page.', 'HTML gives structure: headings, text, lists, links, pictures and forms.', 'The browser turns your HTML into a tree, the DOM.', 'CSS gives the look. A selector picks the element, the rules style it.', 'Every element is a box: content, padding, border, margin.', 'display decides how boxes sit next to each other.', 'Practice: Module 1.2 checklist. It has the practice task and a list to tick off.'], ''],
  ['1.2-A', 'Accessibility: ARIA roles, keyboard navigation, screen-reader testing', 'nav', ['Accessible means everyone can use your page, also without a mouse or without seeing it.', 'Correct tags do most of the work.', 'Test with the keyboard: Tab, Enter and Space.', 'Add ARIA only when no HTML tag fits.'], '<nav aria-label="Main">\n<a class="skip" href="#main">Skip to content</a>'],
  ['1.2-R', 'Recap: HTML structure and the box model', 'page', ['Repeat structure and boxes from memory.', 'Draw this page as boxes on paper.', 'Write the tag name in each box.', 'Compare with the Inside tab.'], ''],

  ['1.3-1', 'Media in HTML5: audio, video, YouTube and iframe embeds', 'media', ['video and audio play your own files. iframe shows another website.', 'Add controls so people can press play.', 'YouTube: press Share, then Embed, and paste the iframe.', 'Always give an iframe a title.'], '<video src="kites.mp4" controls></video>\n<iframe\n  src="https://www.youtube.com/embed/VIDEO_ID"\n  title="How to fly a kite"\n  allowfullscreen></iframe>'],
  ['1.3-2', 'Explore HTML5: nav, main, header, footer, section, article', 'page', ['Semantic tags say what a part of the page is.', 'header: top. nav: links. main: content. footer: bottom.', 'section: one topic. article: one complete item, such as a card.', 'No tag fits? Then use div.'], '<header>…</header>\n<main>\n  <section>…</section>\n</main>\n<footer>…</footer>'],
  ['1.3-3', 'HTML form: label, radio, checkbox, textarea, submit', 'join', ['A form collects answers. Each field needs a label.', 'Radio: pick one. Give all choices the same name.', 'Checkbox: yes or no. textarea: long answers.', 'A submit button sends the form.'], '<input type="radio" name="level" value="new">\n<input type="radio" name="level" value="some">\n<button type="submit">Save</button>'],
  ['1.3-4', 'CSS flex layout overview: display, direction, items', 'hero', ['Flexbox puts items in one row or one column.', 'display: flex goes on the parent.', 'justify-content moves items along the line.', 'align-items moves items across the line.', 'gap adds space between items.'], '.actions {\n  display: flex;\n  flex-direction: row;\n  gap: 12px;\n}'],
  ['1.3-5', 'Navigation: navbar and internal navigation between files', 'nav', ['A link can jump inside the page or open another file.', 'href="#kites" jumps to the element with id="kites".', 'href="rules.html" opens a file in the same folder.', 'This navbar uses both.'], '<a href="#kites">Kites</a>\n<a href="rules.html">Safety rules</a>'],
  ['1.3-6', 'Hero: a simple banner with Flexbox', 'hero', ['Flexbox can place hero text in the middle of the screen.', 'flex-direction: column stacks the text and buttons.', 'justify-content: center puts them in the middle of the height.', 'min-height: 90vh means 90% of the screen height.'], '.hero {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  min-height: 90vh;\n}'],
  ['1.3-7', 'Card: card sections and styling', 'kites', ['A card is one box that holds one item.', 'Build one card first, then copy it.', 'All cards share one class, so one CSS change updates all.', 'margin-top: auto pushes the price to the bottom.'], '<article class="card">\n  <img src="petkati.svg" alt="…">\n  <h3>Petkati</h3>\n  <p class="price">৳40</p>\n</article>'],
  ['1.3-8', 'HTML overview: summary and practice task', 'page', ['Always write the HTML before the CSS.', 'Practice: a page with a navbar, a hero, three cards and a form.', 'Read the page without CSS. Does the order make sense?', 'Only then start styling.'], ''],
  ['1.3-A', 'CSS custom properties and modern selectors (:has, :is)', 'kites', ['Three tools for shorter CSS. Try them in a file of your own.', 'Custom property: store a value once, use it everywhere.', ':is() joins several selectors into one.', ':has() styles a parent because of what is inside it.'], ':root { --ink: #14213d; }\n:is(h1, h2, h3) { line-height: 1.05; }\n.card:has(a:hover) { transform: translateY(-6px); }'],
  ['1.3-R', 'Recap: Flexbox drills', 'hero', ['Repeat Flexbox in Try it, under Practice.', 'Put all boxes in the exact centre.', 'Put them in a column on the right.', 'Spread them from edge to edge.'], ''],

  ['1.4-1', 'CSS Modules and box model recap: px, %, em, rem, auto', 'kites', ['CSS has fixed units and units that depend on something else.', 'px: fixed size.', '%: part of the parent.', 'em: based on the font size of the element. rem: based on the font size of the page.', 'margin: 0 auto centres a box that has a width.', 'CSS Modules: a build tool gives each file its own class names.'], '.wrap {\n  max-width: 1152px;\n  margin: 0 auto;\n}'],
  ['1.4-2', 'CSS Grid fundamentals: columns, gap, basic layout', 'calendar', ['CSS Grid makes rows and columns.', 'display: grid goes on the parent.', 'grid-template-columns sets the columns.', '1fr is one equal share of the free space.', 'gap is the space between boxes.'], '.calendar {\n  display: grid;\n  grid-template-columns: repeat(7, 1fr);\n  gap: 8px;\n}'],
  ['1.4-3', 'Grid in practice: add a calendar section to your own site', 'calendar', ['A calendar is a list in a grid with 7 columns.', 'Write one li for each day.', 'Move day 1 with grid-column-start.', 'The other days follow on their own.'], '.calendar li:first-child {\n  grid-column-start: 6; /* Friday */\n}'],
  ['1.4-4', 'Pseudo-classes: hover, focus, visited', 'nav', ['A pseudo-class styles an element in one state.', ':hover: the mouse is on it.', ':focus-visible: the keyboard is on it.', ':visited: the link was opened before.', 'Never remove the focus outline without adding another.'], 'a:hover { border-color: gold; }\na:focus-visible { outline: 3px solid gold; }\na:visited { color: purple; }'],
  ['1.4-5', 'CSS positioning: static, relative, absolute, fixed, sticky, z-index', 'nav', ['position decides how an element is placed.', 'static: normal place.', 'relative: moved a little, its old space stays.', 'absolute: placed inside the nearest positioned parent.', 'fixed: stays on the screen.', 'sticky: scrolls, then sticks. This navbar does that.', 'z-index: a higher number is on top.'], '.topbar {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n}'],
  ['1.4-6', 'Introduction to media queries and responsiveness', 'footer', ['A media query uses CSS only on some screen sizes.', 'Write the phone style first.', 'min-width: 768px means 768px and wider.', 'Add columns when there is room.'], '@media (min-width: 768px) {\n  .cards { grid-template-columns: repeat(2, 1fr); }\n}'],
  ['1.4-7', 'Mobile device responsiveness', 'footer', ['A phone page needs one column and big buttons.', 'Use text of 16px or more.', 'Add the viewport meta tag. Without it, the page looks tiny.', 'Pick Phone in Try it, under Practice.'], '<meta name="viewport"\n  content="width=device-width, initial-scale=1">'],
  ['1.4-8', 'Tablet responsiveness and module summary', 'footer', ['A tablet sits between phone and desktop: about 768px to 1023px.', 'Here, the cards change to two columns and the menu appears.', 'Flexbox: one direction. Grid: rows and columns.', 'Position: exceptions. Media queries: screen sizes.'], ''],
  ['1.4-A', 'CSS animations and transitions', 'hero', ['A transition is a smooth change. An animation moves on its own.', 'Transition: from one state to another, such as hover.', 'Animation: follows @keyframes and can repeat.', 'Animate transform and opacity. They are the smoothest.', 'Turn movement off for people who ask for less.'], '@keyframes sway {\n  from { transform: rotate(-9deg); }\n  to { transform: rotate(11deg); }\n}\n.kite { animation: sway 5s infinite alternate; }'],
  ['1.4-R', 'Recap: flex vs grid and positioning drills', 'calendar', ['Choose between Flexbox and Grid with one question.', 'One line of items? Use flex.', 'Rows and columns together? Use grid.', 'Drill: navbar, photo gallery, calendar, row of buttons. Which one fits each?'], ''],

  ['1.5-1', 'Your file system: paths, folders, the Linux tree', 'diary', ['A path is the route to a file.', './ means this folder. ../ means one folder up.', 'assets/petkati.svg means: open assets, then take petkati.svg.', 'In Linux, everything starts at /.'], 'web-postmortem/\n  index.html\n  rules.html\n  assets/\n    petkati.svg\n\nsrc="assets/petkati.svg"'],
  ['1.5-2', 'Create your first GitHub repository and explore', 'diary', ['A repository is a project folder that remembers its changes.', 'On github.com, press New and give it a name.', 'Leave it empty if your files are already on your computer.', 'Copy the address and add it as the remote.'], 'git remote add origin https://github.com/you/ghuri-club.git'],
  ['1.5-3', 'Basic commands: git init, git add, git commit', 'diary', ['Three commands save your work.', 'git init: start. Do this once per project.', 'git add: choose the changes.', 'git commit: save them with a message.', 'Practise in Try it, under Practice. Nothing can break.'], 'git init\ngit add .\ngit commit -m "Add page structure"'],
  ['1.5-4', 'Send small incremental changes to GitHub with git push', 'diary', ['git push sends your commits to GitHub.', 'A commit is only on your computer until you push.', 'Push after each small finished step.'], 'git push -u origin main   # first time\ngit push                  # after that'],
  ['1.5-5', 'Common GitHub issues for beginners', 'diary', ['Most Git errors tell you the fix. Read them from the top.', '"nothing added to commit": run git add.', '"No configured push destination": add the remote.', '"rejected, fetch first": run git pull, then git push.'], 'git status   # always start here'],
  ['1.5-6', 'README basics and writing rules', 'diary', ['The README tells people what your project is.', 'Say what it is, how to run it and what you used.', '# makes a heading. - makes a list item.', 'Write for someone who has never seen your code.'], '# Ghuri Club\n\nA practice website for a kite club.\n\n## Run it\nOpen index.html in your browser.'],
  ['1.5-7', 'Module summary and the basic Git workflow', 'diary', ['Repeat the same loop every day.', 'Edit, check, add, commit, push.', 'git status shows where you are.', 'Many small loops are better than one big one.'], 'git status\ngit add .\ngit commit -m "Style navbar"\ngit push'],
  ['1.5-8', 'AI as tutor: ask AI to explain concepts, errors and your own code', 'diary', ['Ask AI to explain first, not to write the code.', 'Say that you are a beginner.', 'Paste the exact error and the code around it.', 'Ask for one hint, not the full answer.'], 'I am a beginner. Explain this error in simple words.\nDo not fix it yet. Give me one hint.\nError: [paste it]\nMy code: [paste it]'],
  ['1.5-9', 'Check the tutor: verify an AI explanation and fix it yourself', 'diary', ['AI can sound sure and still be wrong.', 'Run the code yourself.', 'Change one thing. Is the explanation still true?', 'Look it up on MDN.'], ''],
  ['1.5-A', 'Git branches, merge conflicts and rebase', 'diary', ['A branch is a separate copy of your work to try things safely.', 'merge joins the branch back.', 'Conflict: two people changed the same line. Choose what stays, then add and commit.', 'rebase puts your commits on top of newer ones.', 'Do not rebase commits other people already use.'], 'git switch -c new-footer\ngit switch main\ngit merge new-footer\n\n<<<<<<< HEAD\nyour line\n=======\ntheir line\n>>>>>>> new-footer'],
  ['1.5-R', 'Recap: a Git recovery drill', 'diary', ['Practise undoing mistakes in Try it, under Practice.', 'Edit a file, then drop the edit with git restore.', 'Stage a file, then unstage it with --staged.', 'Careful: git restore deletes unsaved edits for good.'], 'git restore index.html            # drop the edit\ngit restore --staged index.html   # unstage, keep the edit'],

  ['1.6-1', 'Getting started with Tailwind; explore color', 'workshops', ['Tailwind gives you ready-made classes, so you style inside the HTML.', 'bg- is background. text- is text colour or size.', 'Colours have numbers: 50 is very light, 950 is very dark.', 'bg-amber-300 is the yellow behind this section.'], '<div class="bg-amber-300 text-slate-900">'],
  ['1.6-2', 'Tailwind typography, background, text, border', 'workshops', ['One class sets one style.', 'text-2xl: size. font-bold: thickness.', 'text-slate-700: text colour. bg-white: background.', 'border: line. rounded-2xl: round corners.'], '<h3 class="text-2xl font-bold">\n<p class="text-slate-700">'],
  ['1.6-3', 'Tailwind width, height, padding, margin', 'workshops', ['Numbers in Tailwind are steps of 4px.', 'p-6 is 6 × 4 = 24px of padding.', 'p is padding. m is margin. w is width. h is height.', 'x: left and right. y: top and bottom.'], 'p-6   = padding: 1.5rem\npx-5  = left and right 1.25rem\nmt-8  = margin-top: 2rem\nw-full, h-12'],
  ['1.6-4', 'Tailwind flex layout and responsive flex', 'workshops', ['Tailwind has a class for every Flexbox value.', 'flex: turn it on. flex-col: go down.', 'items-center: align-items. justify-between: space-between.', 'md: in front means only from 768px.'], '<div class="flex flex-col gap-3 md:flex-row">'],
  ['1.6-5', 'Grid layout and responsive grid', 'workshops', ['Start with one column, then add more for wide screens.', 'grid gap-4: one column with space.', 'md:grid-cols-2: two columns from 768px.', 'lg:grid-cols-3: three columns from 1024px.'], '<ul class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">'],
  ['1.6-6', 'Product build: plan the first screens of your product', 'hero', ['Plan on paper before you code.', 'Who is it for?', 'What is the one thing they should do?', 'What must they see first?', 'Sketch two screens: landing and list.'], ''],
  ['1.6-7', 'Product build: landing screen with Flexbox', 'hero', ['A landing screen needs one heading, one sentence and one button.', 'Stack them with flex and flex-col.', 'Centre them with justify-center.', 'Add the picture last.'], '<section class="flex min-h-screen flex-col justify-center gap-6 px-4">\n  <h1 class="text-5xl font-extrabold">…</h1>\n  <p class="text-lg">…</p>\n</section>'],
  ['1.6-8', 'Product build: responsive list screen with Grid', 'workshops', ['A list screen is one item, repeated in a grid.', 'Build one item first, then copy it.', 'Add md: and lg: columns.', 'Test with a very long title and with only one item.'], '<ul class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">\n  <li class="rounded-2xl bg-white p-6">…</li>\n</ul>'],
  ['1.6-A', 'Tailwind configuration, design tokens and dark mode', 'workshops', ['You can add your own names to Tailwind.', 'Write them inside @theme in the CSS file.', '--color-kite gives you bg-kite and text-kite.', 'dark: classes work when the visitor uses dark mode.'], '@import "tailwindcss";\n@theme {\n  --color-kite: #d11d61;\n}\n\n<div class="bg-white dark:bg-slate-900">'],
  ['1.6-R', 'Recap: rebuild-this-card micro tasks in Tailwind', 'workshops', ['Rebuild the card from memory in Try it, under Practice.', 'Press Remove all.', 'Switch classes on until the card looks right.', 'Guess what each class does before you press it.'], '']
];

// Which lessons explain which element. The first matching line comes first.
const LESSONS_FOR = [
  ['.topbar', ['1.4-5', '1.3-5']],
  ['.bar, .actions', ['1.3-4', '1.3-R']],
  ['.hero', ['1.3-6', '1.3-4', '1.6-6', '1.6-7']],
  ['.kite, .roofs', ['1.4-5', '1.4-A']],
  ['.cards', ['1.4-2', '1.4-8']],
  ['.card', ['1.3-7', '1.2-8', '1.2-10']],
  ['.calendar, .calendar li', ['1.4-2', '1.4-3', '1.4-R']],
  ['.planner, .screens, .diary-grid, .story, .join', ['1.4-2', '1.4-6']],
  ['.footer-grid', ['1.4-6', '1.4-7', '1.4-8']],
  ['.commits, .commits *', ['1.5-3', '1.5-4', '1.5-7']],
  ['.readme, .readme *', ['1.5-6', '1.5-1']],
  ['#workshops ul', ['1.6-5', '1.6-8']],
  ['#workshops li', ['1.6-4', '1.6-3', '1.6-R']],
  ['#workshops h3, #workshops p', ['1.6-2']],
  ['#workshops a', ['1.6-1', '1.6-3']],
  ['.wrap', ['1.4-1', '1.2-8']],
  ['.button', ['1.2-3', '1.2-10', '1.4-4']],
  ['html, head, body, title', ['1.2-1', '1.2-5']],
  ['meta', ['1.4-7', '1.2-1']],
  ['link, style', ['1.2-6', '1.2-7']],
  ['script', ['1.2-5']],
  ['header, nav, main, section, article, footer', ['1.3-2', '1.2-A']],
  ['h1, h2, h3, p, strong, em, mark, br, time', ['1.2-2', '1.2-9']],
  ['ul, ol, li, dl, dt, dd, img, button', ['1.2-3']],
  ['a', ['1.2-3', '1.3-5', '1.4-4']],
  ['video, audio, iframe', ['1.3-1']],
  ['form, input, select, option, textarea, label, fieldset, legend, output', ['1.3-3', '1.2-4']],
  ['div, span', ['1.2-10', '1.2-7', '1.3-2']],
  ['code, pre', ['1.2-2', '1.5-6']],
  ['address', ['1.3-2', '1.2-2']]
];

// Tailwind class: [the CSS it writes, plain words]
const TW = {
  'bg-amber-300': ['background-color: var(--color-amber-300)', 'Warm yellow background'],
  'bg-white': ['background-color: #fff', 'White background'],
  'bg-slate-900': ['background-color: var(--color-slate-900)', 'Very dark blue-grey background'],
  'hover:bg-pink-700': ['&:hover { background-color: var(--color-pink-700) }', 'Pink background on hover'],
  'text-white': ['color: #fff', 'White text'],
  'text-slate-900': ['color: var(--color-slate-900)', 'Very dark text'],
  'text-slate-700': ['color: var(--color-slate-700)', 'Dark grey text'],
  'text-slate-600': ['color: var(--color-slate-600)', 'Grey text'],
  'text-sm': ['font-size: 0.875rem', 'Small text'],
  'text-2xl': ['font-size: 1.5rem', 'Big text'],
  'text-center': ['text-align: center', 'Text in the middle'],
  'font-bold': ['font-weight: 700', 'Bold'],
  'no-underline': ['text-decoration-line: none', 'No line under the link'],
  'list-none': ['list-style-type: none', 'No bullets'],
  'px-4': ['padding-inline: 1rem', '16px left and right'],
  'px-5': ['padding-inline: 1.25rem', '20px left and right'],
  'md:px-10': ['@media (width >= 48rem) { padding-inline: 2.5rem }', '40px left and right from 768px'],
  'py-3': ['padding-block: 0.75rem', '12px top and bottom'],
  'py-20': ['padding-block: 5rem', '80px top and bottom'],
  'p-6': ['padding: 1.5rem', '24px on every side'],
  'mt-8': ['margin-top: 2rem', '32px of space above'],
  'mt-auto': ['margin-top: auto', 'Pushed to the bottom'],
  'mx-auto': ['margin-inline: auto', 'Centred left to right'],
  'max-w-6xl': ['max-width: 72rem', 'Never wider than 1152px'],
  'flex': ['display: flex', 'Children in a line'],
  'flex-col': ['flex-direction: column', 'The line goes down'],
  'grid': ['display: grid', 'Rows and columns'],
  'gap-3': ['gap: 0.75rem', '12px between children'],
  'gap-4': ['gap: 1rem', '16px between children'],
  'md:grid-cols-2': ['@media (width >= 48rem) { grid-template-columns: repeat(2, minmax(0, 1fr)) }', 'Two columns from 768px'],
  'lg:grid-cols-3': ['@media (width >= 64rem) { grid-template-columns: repeat(3, minmax(0, 1fr)) }', 'Three columns from 1024px'],
  'rounded-2xl': ['border-radius: 1rem', 'Round corners'],
  'rounded-full': ['border-radius: calc(infinity * 1px)', 'Pill shape'],
  'shadow-lg': ['box-shadow: 0 10px 15px -3px …', 'Large soft shadow']
};
