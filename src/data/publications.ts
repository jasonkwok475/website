export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  note: string;
  url?: string;
}

export const publications: Publication[] = [
  {
    title: 'Video-based modal identification of operating wind turbines under field conditions',
    authors: ['Mona Amer', 'Jason Kwok', 'Matheus De Oliveira', 'Mehrtash Motamedi', 'Carlos E. Ventura'],
    venue: 'Experimental Techniques',
    note: 'Submitted 2026, under review',
  },
  {
    title: 'Exploring crosslinking strategies for alginate membranes in aqueous redox flow batteries',
    authors: ['Jason Kwok', 'Ember Wu', 'Sneha Vadodariya', 'Adriel Villanueva', 'Daniel Han'],
    venue: 'Canadian Journal of Undergraduate Research',
    note: 'Conference abstract, MURC 2026 Special Edition',
    url: 'https://cjur.ca/wp-content/uploads/2026/05/MURC-x-CJUR-2026.pdf#page=43',
  },
];
