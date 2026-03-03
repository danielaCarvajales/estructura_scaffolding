'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */

    const roles = [
      {// id: 1,
        name: 'Administrador',
        description: 'Rol para los usuarios administradores',
        created_at: new Date(),
        updated_at: new Date()
      },
      {// id: 2,
        name: 'Usuario',
        description: 'Rol para los usuarios regulares',
        created_at: new Date(),
        updated_at: new Date()
      },
    ];

    await queryInterface.bulkInsert("roles", roles);
  },

  async down(queryInterface) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    await queryInterface.bulkDelete("roles", null, {});
  }
};
