import {faker} from '@faker-js/faker';
export function createFakeCustomerData()
{
    return{
        title:'Mr. ',
        firstName:faker.person.firstName(),
        lastName:faker.person.lastName(),
        emailAddress:faker.internet.email(),
        password:'Ganesh@123@',
        date:'14',
        month:'10',
        year:'1993'

    }
}