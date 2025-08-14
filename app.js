var access;
(function (access) {
    access[access["ADMIN"] = 123] = "ADMIN";
    access[access["MODERATOR"] = 345] = "MODERATOR";
    access[access["USER"] = 111] = "USER";
})(access || (access = {}));
var student = {
    name: 'Juan',
    age: 19,
    interest: ['basketball', 'reading'],
    // access : [1, 'admin'] 
    access: access.ADMIN
};
if (student.access === access.ADMIN) {
    console.log('is admin');
}
// if(student.access === 123) {
//   console.log('is admin')
// }
