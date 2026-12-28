export const site = {
  url: 'https://www.maxigimenez.xyz',
  name: 'Maxi Gimenez',
  title: 'Maxi Gimenez, Engineering Manager at Currents',
  description: 'Maxi Gimenez is an Engineering Manager at Currents, writing about building tools, leading teams and the craft of software engineering.',
};

export const person = {
  '@type': 'Person',
  '@id': `${site.url}/#person`,
  name: site.name,
  url: site.url,
  image: `${site.url}/avatar-pixel.png`,
  jobTitle: 'Engineering Manager',
  worksFor: { '@type': 'Organization', name: 'Currents', url: 'https://currents.dev' },
  sameAs: ['https://github.com/maxigimenez', 'https://linkedin.com/in/maxigimenez'],
};
