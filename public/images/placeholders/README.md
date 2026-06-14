# Image placeholders

This site currently uses generated gradient placeholders
(`components/shared/ImagePlaceholder.tsx`) instead of real photos, so it
looks complete with zero images and ships with no large binary assets.

To swap in real images later, add files to this folder and update the
relevant component to render an `next/image` `<Image>` instead of
`<ImagePlaceholder>`. Suggested filenames and dimensions:

| File | Used on | Suggested size |
| --- | --- | --- |
| `yasir-portrait.jpg` | About → My Story | 800 x 1000 (3:4) |
| `khadeejah-banner.jpg` | The Khadeejah of Kashmir → Brand Hero | 1600 x 600 (16:6) |
| `khadeejah-tailoring.jpg` | The Khadeejah of Kashmir → Tailoring Concept | 1000 x 1000 (square) |
| `project-khadeejah.jpg` | Projects → The Khadeejah of Kashmir | 1280 x 720 (16:9) |
| `project-ecommerce.jpg` | Projects → E-Commerce Platform | 1280 x 720 (16:9) |
| `project-education.jpg` | Projects → Educational Projects | 1280 x 720 (16:9) |
| `project-experiments.jpg` | Projects → Personal Coding Experiments | 1280 x 720 (16:9) |

Keep images optimized (compressed JPG/WebP) for fast page loads.
