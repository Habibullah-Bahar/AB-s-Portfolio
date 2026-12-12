// ============================================================
//  PROJECTS  -  this is where you add new work
//
//  HOW TO ADD A PROJECT
//  1. Copy the image into public/images/projects/
//  2. Add a new object to the `projects` list below
//  3. Save. The website updates by itself.
//
//  category must be one of: '2d', '3d', 'residential'
//
//  Example (remove the // to use it):
//
//  {
//    id: 'two-bedroom-flat',
//    title: 'Two Bedroom Flat',
//    category: '2d',
//    description: 'A short description of the project.',
//    images: [
//      { src: '/images/projects/two-bedroom-flat-1.jpg', alt: '2D plan of a two bedroom flat' },
//      { src: '/images/projects/two-bedroom-flat-2.jpg', alt: 'Furniture layout of the flat' },
//    ],
//  },
// ============================================================

export const categories = [
  { id: 'all', label: 'All Projects' },
  { id: '2d', label: '2D Floor Plans' },
  { id: '3d', label: '3D Floor Plans' },
  { id: 'residential', label: 'Residential Projects' },
]

export const projects = []
