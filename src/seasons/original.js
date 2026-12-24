import { glyph } from '../glyph.js';

// The everyday logo: the plain V mark, no seasonal decoration and no animation.
export default {
  id: 'original',
  name: 'Original logo',
  render({ t, brand }) {
    return {
      title: `${brand.name} Logo`,
      desc: `The ${brand.letter} brand mark of ${brand.owner} (${brand.name}).`,
      body: `
  ${glyph(t, 0)}`,
    };
  },
};
