import { faker } from '@faker-js/faker';

export class DataGenerator {
  static generateEmail(): string {
    return faker.internet.email();
  }

  static generateContact() {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      phone: faker.phone.number(),
      company: faker.company.name(),
      jobTitle: faker.person.jobTitle(),
      address: {
        street: faker.location.streetAddress(),
        city: faker.location.city(),
        state: faker.location.state(),
        zipCode: faker.location.zipCode(),
        country: faker.location.country()
      }
    };
  }

  static generateLead() {
    return {
      companyName: faker.company.name(),
      contactName: faker.person.fullName(),
      email: faker.internet.email(),
      phone: faker.phone.number(),
      status: faker.helpers.arrayElement(['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation']),
      value: faker.number.int({ min: 1000, max: 100000 }),
      source: faker.helpers.arrayElement(['Website', 'Referral', 'Social Media', 'Email Campaign'])
    };
  }

  static generateRandomString(length: number = 10): string {
    return faker.string.alphanumeric(length);
  }

  static generateRandomNumber(min: number = 1, max: number = 100): number {
    return faker.number.int({ min, max });
  }
}