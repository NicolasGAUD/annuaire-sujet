export type Person = {
  login: {uuid: string;};
  title: string;
  name: {first: string, last: string};
  email: string;
  phone: string;
  cell: string;
  dob : {age: number};
  gender: 'male' | 'female';
  location: {city: string, country: string};
  picture: {large: string; medium: string};
};

export type PeopleResponse = {
  results: Person[];
};
