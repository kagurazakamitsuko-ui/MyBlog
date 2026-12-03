// Edit this file to personalize the site. No framework or build step required.
export const profile = {
  name: 'Kagurazaka Mitsuko',
  shortName: 'Mitsuko',
  introduction: "Welcome to my little corner of the internet.",
  paragraphs: [
    "This is a home for things I make, things I notice, and thoughts that need somewhere to land.",
    "A little notebook, a shelf for projects, and a place to be myself. Take a look around. I'm glad you're here."
  ],
  // Add your real email to display a contact link. Leave blank to hide it.
  email: '',
  // Example: { label: 'GitHub', url: 'https://github.com/your-username' }
  socialLinks: []
};

// These are clearly labeled sample articles. Replace them with your own writing.
export const posts = [
  {
    slug: 'a-little-corner',
    title: 'A little corner of the internet',
    description: 'On making a place to put the things that matter to you.',
    date: '2026-12-03',
    category: 'Ramblings',
    tags: ['the small web', 'beginnings'],
    sample: true,
    content: [
      { type: 'p', text: "There's something nice about a website that belongs to a person. A few links, a few words, a background they liked enough to keep." },
      { type: 'p', text: "It doesn't have to be a portfolio or a business. It can just be a place. A little room on the internet, with the door left open." },
      { type: 'h2', text: 'Start with a page' },
      { type: 'p', text: "You don't need a grand plan. Start with an introduction. Add a thing you made, a photo you like, or a thought you keep coming back to. Follow the links and see what grows." },
      { type: 'quote', text: 'A website can be small and still be a whole world.' },
      { type: 'p', text: "Maybe the best part is that it doesn't have to be finished. You can change the wallpaper tomorrow." }
    ]
  },
  {
    slug: 'leave-room-for-the-detour',
    title: 'Leave room for the detour',
    description: 'A small reminder that curiosity is a perfectly good reason.',
    date: '2026-12-02',
    category: 'Notes',
    tags: ['curiosity', 'making things'],
    sample: true,
    content: [
      { type: 'p', text: "Some projects start with a clear destination. Others start with a question: what happens if I try this?" },
      { type: 'p', text: "The second kind tends to leave a mess. Half-finished sketches, a dozen open tabs, a folder named something like 'test-final-actually-final'." },
      { type: 'h2', text: 'The useful kind of wandering' },
      { type: 'p', text: "But a detour can teach you something the plan never would. A tool you wouldn't have touched. A color combination you wouldn't have chosen. A simpler way to build the thing you wanted in the first place." },
      { type: 'p', text: "Not every experiment needs to become a project. Sometimes learning one small thing is enough." }
    ]
  },
  {
    slug: 'hello-world',
    title: 'Hello, world. Again.',
    description: 'Every notebook needs a first page. This is that page.',
    date: '2026-12-01',
    category: 'Site updates',
    tags: ['beginnings', 'the small web'],
    sample: true,
    content: [
      { type: 'p', text: "A first post is a funny thing. It feels like it ought to explain everything, but there's not much to explain yet." },
      { type: 'p', text: "So here's a simpler beginning: hello. Here's a place for notes, experiments, and the occasional ramble." },
      { type: 'p', text: "The pages are still a little empty. That's okay. A notebook is supposed to have blank pages." },
      { type: 'h2', text: 'What comes next?' },
      { type: 'p', text: "Something small, probably. A thought worth keeping, or a thing worth sharing. We'll see." }
    ]
  }
];

// Add real projects here. Example:
// { title: 'My project', description: 'What it does.', url: 'https://...', tags: ['web'], image: './my-project.webp' }
export const projects = [];
