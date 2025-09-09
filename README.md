# EHEIM Digital API

A TypeScript library for controlling and managing EHEIM Digital devices via their local HTTP API.

## Features

| Device                 | Implemented? | Tested? |
| ---------------------- | :----------: | :-----: |
| professionel 5e series |     [ ]      |   [ ]   |
| classicVARIO+e         |     [ ]      |   [ ]   |
| pHcontrol+e            |     [ ]      |   [ ]   |
| LEDcontrol+e series    |     [ ]      |   [ ]   |
| thermocontrol+e        |     [ ]      |   [ ]   |
| autofeeder+            |     [ ]      |   [ ]   |
| reeflexUV+e            |     [ ]      |   [ ]   |

- Extensive documentation and JSDoc comments
- Error handling and validation
- Type-safe DTOs and interfaces
- Type improvements: Some data types have been enhanced for better usability and type safety. For example, values represented as 0/1 in the API are mapped to boolean in this library.

---

**Note:** This library was implemented based on the official documentation at [https://api.eheimdigital.com](https://api.eheimdigital.com), using version 2.03.6 (dated 26.11.2024).

## Installation

```shell
npm install XXX // TODO: package name
```

## Usage

```typescript
import { EheimClient } from "eheim-api"

const client = new EheimClient({
    ip: "192.168.1.100", // Ip address of your EHEIM device
    auth: {
        username: "api", // Default username: api
        password: "admin", // Default password: admin
    },
})

const status = await client.professionel5e.getStatus("24:4C:AB:02:4E:34")
console.log(status)
```

## Documentation

// TODO: Create and link documentation

## License

MIT License © 2025 Meik Menzel

## Disclaimer

EHEIM is a registered trademark of EHEIM GmbH & Co. KG. This project is not affiliated with, endorsed by, or supported by EHEIM GmbH & Co. KG. All product and company names are trademarks™ or registered® trademarks of their respective holders. Use of them does not imply any affiliation with or endorsement by them.
