# Customer Management with Ant Design v5

A beginner-friendly React and TypeScript project using JSON Server (db.json).
The application supports List, Create, View, Edit, Delete and Search.

## Run locally

Install Node.js 22 or later, then run:

```bash
npm ci
```

Terminal 1 — start JSON Server:

```bash
npm run server
```

Terminal 2 — start React using Vite:

```bash
npm run dev
```

JSON Server runs at http://localhost:3001 and Vite normally runs on port 5173.
Keep both terminals running. To check TypeScript and build the project, run
`npm run build`.

## Follow one customer through the code

1. Start in `src/main.tsx`. React renders `App`, which chooses a screen from the URL.
2. Open `src/pages/CustomerManagement.tsx`. The directory calls `useCustomers()` to load records. Typing in Search changes the local search text and filters the list.
3. Click **Add customer**. The create page passes its `handleSave` function to `CustomerForm` as a prop named `onSave`.
4. Click **Save customer**. Ant Design checks each field. If the form is valid, it calls `save`, which converts the date to text and calls `onSave`.
5. In `src/services/customerService.ts`, `createCustomer` checks the PAN and sends a POST request. After success the page returns to the directory and loads the saved records.
6. Try **Edit**. The same form starts with the saved values. This time `onSave` calls `updateCustomer`, which sends a PUT request.

## Source structure

- components: customer list, form, view and delete confirmation.
- pages/CustomerManagement.tsx: screen logic, searching and navigation.
- hooks/useCustomers.ts: reusable loading, customer data and error handling.
- services/customerService.ts: HTTP requests with fetch.
- types/customer.ts: TypeScript interfaces and customer ID formatting.
- App.tsx: React Router routes.
- db.json: mock customer data storage.

## REST API explanation

A resource is data exposed by a server through a URL. Here, the resource is
`customers`. JSON Server reads and updates the customers array in db.json.

Base URL: `http://localhost:3001`

| Action | Method | Endpoint | Purpose |
| --- | --- | --- | --- |
| List | GET | /customers | Read all customer records |
| View | GET | /customers/:id | Read one customer by numeric ID |
| Create | POST | /customers | Create a new customer |
| Edit | PUT | /customers/:id | Replace an existing customer's details |
| Delete | DELETE | /customers/:id | Remove a customer after confirmation |
| Search | GET + filter | /customers | Filter loaded records by ID, name or PAN |
| PAN check | GET | /customers?pan=ABCDE1234F | Check for a duplicate PAN |

### GET - List and View

GET reads data without changing it. GET /customers returns an array.
GET /customers/1 returns the customer whose ID is 1. The view and edit
screens fetch customer details when they load.

### POST - Create

POST sends the customer form to /customers. JSON Server creates a numeric ID
automatically. For example, the first customer in a new db.json normally has
id 1, displayed as C1001 using "C" + (1000 + id).

### PUT - Edit

GET /customers/1 first loads the existing customer's details into the form.
PUT /customers/1 then replaces the editable customer fields with the
updated form data. The numeric ID stays the same.

### DELETE - Delete

DELETE /customers/1 removes that record. The UI asks for confirmation first.
After successful deletion, the list refreshes from the server.

### Search

The search field uses filter() on the loaded customer list. It matches
the displayed ID, numeric ID, name or PAN without extra API requests.
Before creating or updating a customer, a separate GET query checks PAN
uniqueness. Editing a customer with the same PAN is allowed.

### Request and response handling

POST and PUT send the header Content-Type: application/json. JSON.stringify()
converts the form object into JSON text. The service checks response.ok;
a non-successful response throws an error shown on the screen. response.json()
converts the response into JavaScript data. Typical success statuses are
200 (GET, PUT, DELETE) and 201 (POST); an unknown customer may return 404.
The forms disable Save while saving and do not call the API on invalid input.

### Example customer JSON (fictional)

```json
{
  "name": "Ravi Kumar",
  "pan": "ABCDE1234F",
  "mobile": "9876543210",
  "email": "ravi@example.com",
  "dob": "2000-01-01",
  "address": "Sample Address",
  "status": "Active"
}
```

## React and TypeScript concepts

Functional components, props, useState, useEffect, useCallback, conditional
rendering, event handling, React Router, typed interfaces, custom hooks,
async/await and map/filter/find. useContext is not required here because
each screen fetches its own data and uses local state and props.

## Manual testing

- Start both servers. The initial list should be empty.
- Submit an invalid form and check field errors.
- Create a fictional customer, then view and edit the customer.
- Search by ID, name and PAN, including different letter cases.
- Confirm that a duplicate PAN is rejected.
- Cancel a deletion, then confirm it and check the refreshed list.
- Check db.json for saved records.

This is a local learning project, not a production banking system. Use fictional
details only. Do not commit real customer records. No website is deployed.

## Ant Design v5 implementation

The Layout uses a collapsible Sider, Menu, Header and Breadcrumb. On phones,
open the menu from the left edge and scroll the table horizontally for actions.

- CustomerList displays five rows per page. Search resets pagination.
- CustomerForm shares Ant Design Form rules between create and edit.
  DatePicker restricts birth dates to customers aged 18 or over.
  Day.js converts the selection to YYYY-MM-DD before saving.
  Select controls Active and Inactive status.
- CustomerView opens a Modal over the directory so closing it keeps the search.
- Popconfirm protects deletion. Spin shows loading, Tag and Badge show status,
  message reports save and delete results, and notification reports load errors.

Try adding six fictional records to check page two. Stop JSON Server and
refresh the directory to test error handling, then restart it and click Retry.
