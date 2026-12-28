const img = (n) => `${import.meta.env.BASE_URL}images/${n}.jpg`;
export const MENTOR_IMG = img('mentor');
export const TOPICS = {
  problem: 'Business problem', audience: 'Audience', content: 'Pages and content',
  budget: 'Budget', deadline: 'Deadline',
};
export const CUSTOMERS = [
  { id: 'lakshmi', budget: 5000, features: [['Photo gallery of jars',1200,1],['Price list',800,1],['Simple order form',2000,1],['Loud opening video',2500,0]], level: 1, name: 'Mrs. Lakshmi', role: 'Home pickle maker', img: img('lakshmi'),
    opening: 'Hello, dear. I want a website for my pickles. My neighbour says it must have a video that plays loudly when it opens.',
    answers: {
      problem: 'Orders come by phone all day. I lose track and forget who wanted what.',
      audience: 'Mostly families nearby, and their grown children who moved away.',
      content: 'I have photos of my jars and a price list written in a notebook.',
      budget: 'I can spend about ₹5,000. No more, dear.',
      deadline: 'Before the festival season would be lovely. About a month.' },
    pushback: 'No video? Well, if photos help people order faster, I can live without it. Why are you sure?' },
  { id: 'nadia', budget: 25000, features: [['Lookbook with photos',7000,1],['Stock availability list',9000,1],['Mobile enquiry button',3000,1],['Members-only forum',18000,0]], level: 2, name: 'Ms. Nadia', role: 'Boutique owner', img: img('nadia'),
    opening: 'I run a clothing boutique. I want a website with a members-only forum. I need to see that you understand my business.',
    answers: {
      problem: 'People message me to ask if pieces are in stock. It eats my day, and I still lose sales.',
      audience: 'Working women, 25 to 40, who browse on their phones.',
      content: 'A new collection every two months, with professional photos.',
      budget: 'Around ₹25,000, if you can justify each part.',
      deadline: 'My next collection launches in six weeks.' },
    pushback: 'You think a forum is unnecessary? Convince me. What solves my problem instead, and at what cost?' },
  { id: 'seojun', budget: 1000, features: [['Meeting times',200,1],['How to join',200,1],['Consent-checked photo gallery',400,1],['Custom chat app',8000,0]], level: 3, name: 'Seo-jun', role: 'Student club organiser', img: img('seojun'),
    opening: 'Hi! Our photography club needs a site. Can it have its own chat app? That would be cool, right?',
    answers: {
      problem: 'Nobody knows when we meet, so new students never show up.',
      audience: 'Students at our school, especially first-years.',
      content: 'Meeting times, members’ photos and how to join. Some people don’t want their faces shown.',
      budget: 'Almost nothing. We have about ₹1,000.',
      deadline: 'Club fair is in two weeks!' },
    pushback: 'Oh. We already have a group chat, I guess. What should the site do instead?' },
  { id: 'kabir', budget: 300, features: [['Comic swap list',120,1],['Wanted comics list',80,1],['Parent-approved swap day notice',50,1],['Game and shop',5000,0]], level: 4, name: 'Kabir', role: 'Comic-swap club founder, with a parent’s permission', img: img('kabir'),
    opening: 'I need a website for my comic swaps. It has to have a game, a shop, dragons and EVERYTHING.',
    answers: {
      problem: 'Kids bring comics I already have. Nobody knows what anyone wants to swap.',
      audience: 'Kids in my building. Mum checks everything first.',
      content: 'A list of comics. No home address, Mum says.',
      budget: 'I have ₹300 in my jar.',
      deadline: 'Saturday after next. That’s swap day.' },
    pushback: 'You can’t just say no! Why don’t I need it? Explain it so I get it.' },
];
