```mermaid
sequenceDiagram
  participant browser
  participant server

  Note right of browser: Käyttäjä kirjoittaa noten ja painaa tallenna nappia

  browser ->> server: POST https://studies.cs.helsinki.fi/exampleapp/new_note
  activate server
  Note right of server: Palvelin lisää uuden noten taulukkoon
  server ->> browser: 302 Löytyi, Ohjataan: /exampleapp/notes
  deactivate server

  Note right of browser: Selain lataa sivun uudelleen
  browser ->> server: GET https://studies.cs.helsinki.fi/exampleapp/notes
  activate server
  server ->> browser: HTML dokumentti
  deactivate server
  
  browser ->> server: GET /exampleapp/main.css
  activate server
  server ->> browser: CSS tyylitiedosto
  deactivate server
  
  browser ->> server: GET /exampleapp/main.js
  activate server
  server ->> browser: JS tiedosto
  deactivate server

  Note right of browser: Selain alkaa suorittamaan JS koodia mikä noutaa notet palvelimelta

  browser ->> server: GET /exampleapp/data.json
  activate server
  server ->> browser: JSON sisältö
  deactivate server

  Note right of browser: Selain suorittaa takaisinkutsun jolla renderöi notet.
```
