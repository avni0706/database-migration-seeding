exports.seed = async function (knex) {
    await knex('students').del();

    await knex('students').insert([
        {
            name: 'Cherry',
            age: 20,
            email: 'cherry@gmail.com'
        },
        {
            name: 'Aarav',
            age: 21,
            email: 'aarav@gmail.com'
        },
        {
            name: 'Riya',
            age: 19,
            email: 'riya@gmail.com'
        }
    ]);
};
