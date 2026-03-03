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
    //? CONTRASEÑA: "Password123#"

    const users = [
      {//id 1
        names: "Admin Prub",
        surnames: "Super",
        email: "admin.prub@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1990-01-01",
        role_id: 1,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Admin Prub"} ${"Super"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 2
        names: "John Doe",
        surnames: "Smith",
        email: "john.doe@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1990-01-01",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"John Doe"} ${"Smith"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 3
        names: "Maria",
        surnames: "Gonzalez",
        email: "maria.gonzalez@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1985-05-12",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Maria"} ${"Gonzalez"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 4
        names: "Carlos",
        surnames: "Ramirez",
        email: "carlos.ramirez@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1992-08-23",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Carlos"} ${"Ramirez"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 5
        names: "Lucia",
        surnames: "Fernandez",
        email: "lucia.fernandez@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1988-11-30",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Lucia"} ${"Fernandez"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 6
        names: "Pedro",
        surnames: "Martinez",
        email: "pedro.martinez@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1995-03-17",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Pedro"} ${"Martinez"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 7
        names: "Ana",
        surnames: "Lopez",
        email: "ana.lopez@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1993-07-09",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Ana"} ${"Lopez"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 8
        names: "Miguel",
        surnames: "Santos",
        email: "miguel.santos@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1987-02-25",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Miguel"} ${"Santos"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 9
        names: "Sofia",
        surnames: "Diaz",
        email: "sofia.diaz@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1991-12-14",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Sofia"} ${"Diaz"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 10
        names: "Javier",
        surnames: "Perez",
        email: "javier.perez@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1989-06-21",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Javier"} ${"Perez"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 11
        names: "Laura",
        surnames: "Morales",
        email: "laura.morales@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1994-04-05",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Laura"} ${"Morales"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 12
        names: "Diego",
        surnames: "Castro",
        email: "diego.castro@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1986-09-18",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Diego"} ${"Castro"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 13
        names: "Valeria",
        surnames: "Ruiz",
        email: "valeria.ruiz@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1996-10-29",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Valeria"} ${"Ruiz"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 14
        names: "Fernando",
        surnames: "Torres",
        email: "fernando.torres@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1984-01-15",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Fernando"} ${"Torres"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 15
        names: "Isabel",
        surnames: "Vega",
        email: "isabel.vega@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1997-05-03",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Isabel"} ${"Vega"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 16
        names: "Andres",
        surnames: "Navarro",
        email: "andres.navarro@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1983-12-27",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Andres"} ${"Navarro"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      },
      {//id 17
        names: "Patricia",
        surnames: "Cruz",
        email: "patricia.cruz@example.com",
        password: "$2b$10$BCwDPAxS9mKW/0ClT8z1KOYXjtBlM.0/K0nVuF7zwXdAT/67FhDdq",
        date_birth: "1998-08-11",
        role_id: 2,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${"Patricia"} ${"Cruz"}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
        created_at: new Date(),
        updated_at: new Date()
      }
    ];

    await queryInterface.bulkInsert("users", users);
  },

  async down(queryInterface) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */

    await queryInterface.bulkDelete("users", null, {});
  }
};
