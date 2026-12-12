// ============================================================
//  PROFILE DATA  -  edit this file to update the website text
//  Leave a value as '' (empty) if it is not available yet.
// ============================================================

export const profile = {
  name: 'Abdullah Belal',
  title: 'Civil Engineer & Architectural Floor Plan Designer',
  headline: 'Designing Spaces. Visualizing Possibilities.',
  description:
    'Transforming architectural ideas into practical, functional, and visually appealing 2D and 3D floor plans.',

  // Put the portrait inside public/images/profile/ and change the path here
  photo: '/images/profile/abdullah.jpg',
  photoSmall: '/images/profile/abdullah-sm.jpg',
  photoAlt: 'Portrait of Abdullah, civil engineer and floor plan designer',
}

// ---------- About section ----------
export const about = { 
  intro:
    'Civil Engineering graduate and architectural floor plan designer, focused on 2D and 3D floor plans and residential planning.',

  education: [
    {
      degree: 'Civil Engineering',
      school: 'Dhaka Polytechnic Institute',
      country: 'Bangladesh',
    },
  ],

  // Each block shows your text. If the text is '' a placeholder is shown instead.
  blocks: [
    { id: 'biography', title: 'Biography', text: '' },
    { id: 'journey', title: 'Professional Journey', text: '' },
    { id: 'philosophy', title: 'Design Philosophy', text: '' },
    { id: 'experience', title: 'Experience', text: '' },
  ],
}

// ---------- Contact details ----------
// phone / whatsapp: digits with country code, for example '8801XXXXXXXXX'
// email: 'name@example.com'
// facebook: full profile link, for example 'https://facebook.com/your.page'
export const contact = {
  phone: '+8801749946877',
  whatsapp: '+8801749946877',
  email: 'abbuildingdesign@gmail.com',
  facebook: 'https://www.facebook.com/share/1HwMTzKpau/',
  whatsappMessage: 'Hello Abdullah, I would like to discuss a project.',
}

// Social links shown in the footer (leave '' to show a placeholder)
export const socials = {
  facebook: contact.facebook,
}
