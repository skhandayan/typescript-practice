enum access {ADMIN = 123, MODERATOR = 345, USER = 111}

const student: {
  name: string;
  age: number;
  gender?: string;
  interest: string[];
  // access: [number, string ]
  access: access
} = {
  name: 'Juan',
  age: 19,
  interest: ['basketball', 'reading'],
  // access : [1, 'admin'] 
  access: access.ADMIN
}

if(student.access === access.ADMIN) {
  console.log('is admin')
}

// if(student.access === 123) {
//   console.log('is admin')
// }

