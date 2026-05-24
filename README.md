# covertree-assignment

Tech stack used: NestJS, Prisma, Apollo, nestjs graphql, class-validator, jest.    

## Prerequisites

- Node.js 22+
- PostgreSQL 14+
- [Weatherstack](https://weatherstack.com) API key

## PostgreSQL setup

```bash
# create user and database
psql -U postgres -c "CREATE USER covertree WITH PASSWORD 'covertree';"
psql -U postgres -c "CREATE DATABASE covertree OWNER covertree;"
```

Based on the above: 
```
DATABASE_URL="postgresql://covertree:covertree@localhost:5432/covertree"
```
This url should be insertd in `config/local.env`(se below):

## App setup

After the project is cloned:
```bash
cd <projectDir>
npm install

cp config/sample-local.env config/local.env
# edit config/local.env — set DATABASE_URL (see above) and WEATHERSTACK_API_KEY

npm run prisma:migrate   # creates schema and indexes
npm run start:dev
```

GraphQL playground: http://localhost:3000/graphql

## My assumptions and notes

- Upon WeatherStack failure/unavailability - the property will be created with weatherData and lat, lon as `null`
- GraphQL introspection is enabled and might leak in production build. In real world it would be guarded with smth like : `introspection: process.env.NODE_ENV !== 'production'`.
- api and db key are stored in env file. in real life it would be fetched from secure place like aws secrets manager.