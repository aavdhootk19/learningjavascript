/*
Exercise 4: Factory Functions - URL Builder
Scenario: Your tests run against multiple environments (staging, production). Write a factory function that creates a URL builder for each environment so you never hardcode base URLs.
Requirements:
Write a function `makeUrlBuilder(baseUrl)` that returns a new function
The returned function takes a `path` argument and returns `baseUrl + path`
Create two builders:
`stagingUrl` using `"https://staging.example.com"`
`productionUrl` using `"https://example.com"`
Use each builder to print URLs for `/login` and `/dashboard`
Example Output:
```
Staging URLs:
  https://staging.example.com/login
  https://staging.example.com/dashboard

Production URLs:
  https://example.com/login
  https://example.com/dashboard
```
Bonus: Create a third builder for `"https://dev.example.com"` and generate a `/api/users` URL from it.

*/

