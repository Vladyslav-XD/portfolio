// The three parts of the landing page that the legacy case page drew from the landing page's own markup
// (pe-pricing.dc.html, pe-teachers.dc.html, pe-reviews.dc.html): pricing, teachers and reviews. Their texts are the
// landing page's, in English on both pages, word for word. `title` is the heading in two parts, the second underlined
// in red. The photos' descriptions are the legacy names; their Ukrainian is new copy (rebuild step 4),
// approved by Vlad on 8 Dec 2026.

const added = (en, uk) => ({ en, uk });

export const pricing = {
  title: ['Our', 'lessons'],
  lead: 'Our lessons are thoughtfully designed to be interactive, fostering fast language development through hands-on activities and real-life situations.',
  unit: '/ month',
  button: 'Leave an application',
  // `chosen`: the recommended plan, pulled forward in solid navy.
  plans: [
    { name: 'Econome', price: '35$', text: 'This plan provides learners with the chance to participate in interactive language exercises and group activities, enhancing their conversational skills and confidence in speaking English' },
    { name: 'Standard', price: '60$', chosen: true, text: 'Our standard package offers a well-rounded learning experience, covering reading, writing, listening, and speaking—building a solid foundation of essential English skills' },
    { name: 'Individual', price: '99$', text: 'We provide a personalized learning experience with targeted instruction, addressing individual language goals and challenges while offering tailored feedback' },
  ],
};

export const teachers = {
  title: ['Learn from the', 'Best'],
  lead: 'Discover our team of dedicated educators, committed to guiding you on your journey to English proficiency with personalized and engaging instruction',
  people: [
    { photo: 'teacher1.png', alt: added('Oksana', 'Оксана'), name: 'Oksana', text: 'A expert in beginner-level instruction, Oksana creates a supportive and engaging learning environment with warmth and patience.' },
    { photo: 'teacher2.png', alt: added('Andriy', 'Андрій'), name: 'Andriy', text: 'Andriy’s innovative teaching methods and interactive approach ensure that students stay engaged and eager to learn.' },
    { photo: 'teacher3.png', alt: added('Iryna', 'Ірина'), name: 'Iryna', text: 'Iryna, a specialist in advanced English, delivers intensive instruction to help students master complex language tasks' },
    { photo: 'teacher4.png', alt: added('Dmytro', 'Дмитро'), name: 'Dmytro', text: 'Dmytro, our expert in English for specific purposes, customizes lessons to align with individual career and industry-specific language needs.' },
  ],
};

export const reviews = {
  title: ['Hear from our', 'students'],
  lead: 'Hear from our students as they share their experiences, progress, and the impact of our courses on their language journey.',
  role: 'Student',
  people: [
    { photo: 'student1.png', alt: added('Ganna', 'Ганна'), name: 'Ganna', text: 'Attending this language school has been an incredible experience. The teachers are supportive, and the engaging environment has greatly boosted my confidence in English.' },
    { photo: 'student2.png', alt: added('Vadym', 'Вадим'), name: 'Vadym', text: 'The school provides an excellent mix of theory and practice. Personalized teacher feedback has been invaluable in strengthening my weak areas.' },
    { photo: 'student3.png', alt: added('Alice', 'Аліса'), name: 'Alice', text: 'I appreciate the engaging and interactive teaching methods. Learning here is both fun and effective, and my English skills have improved significantly.' },
  ],
};
