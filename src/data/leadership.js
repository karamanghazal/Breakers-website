// Organization administration ONLY. Add a person here only if they officially hold
// an administrative role. Team leaders are taken from members.js automatically.
export const administrators = [1, 2, 3].map((n) => ({
  id: `admin-${n}`,
  admin: true,
  name: { en: `Administrator ${n}`, ar: `الإداري ${n}` },
  position: { en: 'Official title to be added', ar: 'المسمى الرسمي يُضاف لاحقًا' },
  image: `images/team-members/admin-${n}.svg`,
  bio: { en: '', ar: '' },
  skills: [], linkedin: '', github: '', portfolio: '',
  placeholder: true,
}));
