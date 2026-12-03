// Campus Hub · sesiunea 21 · cereri HTTP
// Fișierul stă în js și se leagă de evenimente/evenimente.html, deschis cu Live Server.
// Scrii sub fiecare bloc, salvezi și pagina se reîncarcă singură: rezultatul se vede în pagină și în Console (F12).
//
// Atenție: un nume (de variabilă sau de funcție) se declară o singură dată într-un fișier.
// Exercițiul 3 se face în evenimente/evenimente.html (un buton nou), iar la Exercițiul 11 adaugi în HTML și un câmp de căutare.
// Exercițiile 1-2 au nume proprii (promisiune ...). Sub Exercițiul 4 e deja scris codul listei de evenimente din sesiunea 18:
// nu-l scrii din nou. Are trei comentarii (Exercițiile 8, 9 și 10): acolo adaugi câte o linie.
// Exercițiile merg unul după altul, pe aceeași pagină, deci nu comentezi nimic după ce termini.
// La DATE DE PORNIRE, codul de sub bloc e deja scris. Console arată o linie de titlu pentru fiecare exercițiu.

/* ===== Exercițiul 1 · GHIDAT · 6 min · Prima cerere: un eveniment de pe server =====
   CE FACI: Ceri de la server un eveniment, îi afișezi titlul în Console și vezi aceeași
     cerere în fila Network.
   PAȘI:
   1. Scrie fetch cu adresa "https://jsonplaceholder.typicode.com/todos/1".
   2. Cu primul .then, transformă răspunsul în obiect: (raspuns) => raspuns.json().
   3. Cu al doilea .then, afișează "Eveniment: " și eveniment.title, apoi "Id pe server: "
      și eveniment.id.
   4. Deschide F12 → Network (filtrul Fetch/XHR), reîncarcă pagina și dă click pe cererea
      „1”.
   5. În Network citește Status (200 OK) și, în fila Response, același obiect pe care îl
      vezi în Console.
   OUTPUT AȘTEPTAT:
     Console: Eveniment: delectus aut autem
     Console: Id pe server: 1
     Network: cererea „1” are Status 200 OK, iar fila Response arată același obiect
   EXPLICAȚIE:
   - jsonplaceholder.typicode.com este un server de test: are liste gata făcute (postări,
     comentarii, todo-uri). O folosim pe cea numită /todos, ca și cum ar fi lista noastră de
     evenimente: titlul de pe server devine numele evenimentului.
   - Network: F12 → fila Network → filtrul Fetch/XHR. Network înregistrează doar cât timp e
     deschis, așa că după ce l-ai deschis apasă F5. Click pe cererea „1”: Headers arată
     Status Code 200 OK, iar Response arată obiectul primit.
   INDICIU: fetch(adresa) → pornește cererea · .then((raspuns) => raspuns.json()) →
     răspunsul brut devine obiect; return-ul e implicit la arrow fără acolade · al doilea
     .then primește obiectul gata făcut · eveniment.title și eveniment.id → cheile din
     obiect (sesiunea 15) · .json() întoarce tot un Promise, de aceea două .then, nu unul ·
     Network înregistrează cererile doar cât timp e deschis: dacă lista e goală, apasă F5.
   GREȘEALĂ FRECVENTĂ: Scrii console.log(raspuns.title) în primul .then: raspuns e răspunsul
     brut al serverului, nu datele; titlul e abia după .json(), în al doilea .then. */

console.log("--- Exercițiul 1 ---");

fetch("https://jsonplaceholder.typicode.com/todos/1")
  .then((raspuns) => raspuns.json())
  .then((eveniment) => {
    console.log("Eveniment: " + eveniment.title);
    console.log("Id pe server: " + eveniment.id);
  });

/* ===== Exercițiul 2 · GHIDAT · 5 min · Cele trei stări ale unui Promise =====
   CE FACI: Aceeași cerere, dar acum te uiți la Promise: îl afișezi imediat, apoi când
     sosește răspunsul, apoi cu adresa stricată.
   PAȘI:
   1. Scrie const rezultat = fetch("https://jsonplaceholder.typicode.com/todos/1"); fără
      .then.
   2. Afișează-o imediat cu console.log("Imediat:", rezultat);
   3. Cu .then afișează "A sosit:" și promisiunea; cu .catch afișează "A eșuat:" și
      promisiunea.
   4. Schimbă adresa în https://adresa-care-nu-exista.invalid/todos/1 și vezi ce se
      afișează.
   5. Schimbă adresa în https://jsonplaceholder.typicode.com/todosx/1 (serverul există,
      evenimentul nu).
   OUTPUT AȘTEPTAT:
     Console: Imediat: Promise {<pending>}
     Console: A sosit: Promise {<fulfilled>: Response}
     Cu adresa .invalid: A eșuat: Promise {<rejected>: TypeError: Failed to fetch}
     Cu /todosx/1: tot „A sosit”: serverul a răspuns (cu 404), deci Promise-ul a reușit
   INDICIU: fetch(adresa) → întoarce imediat un Promise, nu datele · console.log("text",
     rezultat) → afișează textul și promisiunea · .then(() => ...) → rulează când răspunsul
     a venit · .catch(() => ...) → rulează când cererea eșuează · pending = în așteptare,
     fulfilled = a reușit, rejected = a eșuat · la /todosx/1 serverul răspunde 404, dar
     Promise-ul tot „a reușit”: serverul a răspuns, deci cererea a ajuns.
   GREȘEALĂ FRECVENTĂ: Scrii console.log(rezultat.title) în loc de console.log(rezultat): un
     Promise nu are încă titlul, el îl promite; datele apar abia în .then. */

console.log("--- Exercițiul 2 ---");

// Pașii 4 și 5: încearcă și adresele https://adresa-care-nu-exista.invalid/todos/1
// și https://jsonplaceholder.typicode.com/todosx/1 în locul celei de mai jos.
const rezultat = fetch("https://jsonplaceholder.typicode.com/todos/1");
console.log("Imediat:", rezultat);
rezultat
  .then(() => console.log("A sosit:", rezultat))
  .catch(() => console.log("A eșuat:", rezultat));

/* ===== Exercițiul 3 · GHIDAT · 2 min · Butonul „Încarcă de pe server” =====
   CE FACI: Pregătești în pagină un al doilea buton, lângă „Adaugă”: cel care va aduce
     evenimentele de pe server.
   PAȘI:
   1. În evenimente.html, în div-ul signup-form, după butonul „Adaugă”, adaugă un <button>.
   2. Dă-i clasa btn-submit, id-ul buton-server și type="button".
   3. Scrie în el „Încarcă de pe server”, salvează și compară cu Ținta.
   OUTPUT AȘTEPTAT:
     Pagina: lângă „Adaugă” apare al doilea buton, „Încarcă de pe server”
     Apăsat, nu face nimic încă
   INDICIU: Butonul are clasa btn-submit și type="button", ca „Adaugă” · id-ul trebuie scris
     exact, JavaScript îl caută după nume · butonul stă în același signup-form, lângă
     „Adaugă”.
   GREȘEALĂ FRECVENTĂ: Pui butonul în afara div-ului signup-form: apare sub câmp, nu lângă
     „Adaugă”. */

console.log("--- Exercițiul 3 ---");

// Exercițiul 3 se face în evenimente.html, în div-ul signup-form, după butonul „Adaugă”:
// <button class="btn-submit" id="buton-server" type="button">
//   Încarcă de pe server
// </button>

/* ===== Exercițiul 4 · GHIDAT · 4 min · Un eveniment, din datele serverului =====
   CE FACI: Serverul trimite obiecte cu title, iar lista ta are obiecte cu nume, locuri și
     pret. O funcție mică le face la fel.
   PAȘI:
   1. Scrie function dinTodo(todo) care întoarce (return) un obiect nou.
   2. În obiect: id este todo.id + 100 (ca să nu se încurce cu 1, 2, 3 ale tale) și nume
      este todo.title.
   3. Tot acolo: locuri 30 și pret 0, pentru că serverul nu știe de ele.
   4. Încearc-o: console.log(dinTodo({ id: 1, title: "delectus aut autem" }));
   DATE DE PORNIRE: le găsești deja scrise sub acest bloc.
   OUTPUT AȘTEPTAT:
     Console: {id: 101, nume: "delectus aut autem", locuri: 30, pret: 0}
   EXPLICAȚIE:
   - Sub acest bloc găsești codul listei de evenimente din sesiunea 18, gata scris: lista
     evenimente, funcțiile randeaza, adauga, sterge, editeaza, salveaza și butoanele lor.
     Nu-l scrii din nou. Are trei comentarii (Exercițiile 8, 9 și 10): acolo vei adăuga câte
     o linie.
   - id: todo.id + 100 — serverul numără 1, 2, 3...; evenimentele tale au deja 1, 2, 3. Cu
     +100, cele de pe server ajung 101, 102, ... și nu se mai amestecă cu ale tale (altfel
     „Șterge” ar șterge două carduri deodată).
   INDICIU: function dinTodo(todo) { return { ... }; } → funcția primește un obiect de pe
     server și întoarce unul gata pentru lista ta · todo.title → titlul de pe server devine
     nume · locuri și pret nu vin de la server, deci le scrii tu · id + 100: id-urile de pe
     server (1, 2, ...) ajung 101, 102, ..., deci nu se mai bat cu ale tale.
   GREȘEALĂ FRECVENTĂ: Scrii nume: todo.nume: serverul trimite title, nu nume, deci primești
     undefined în loc de titlu. */

console.log("--- Exercițiul 4 ---");
function dinTodo(todo) {
  return {
    id: todo.id + 100,
    nume: todo.title,
    locuri: 30,
    pret: 0,
  };
}
console.log(dinTodo({ id: 1, title: "delectus aut autem" }));

let evenimente = [
  { id: 1, nume: "Hackathon", locuri: 20, pret: 90 },
  { id: 2, nume: "Workshop CSS", locuri: 30, pret: 40 },
  { id: 3, nume: "Meetup", locuri: 35, pret: 0 },
];
let urmatorulId = 4;
let idInEditare = null;
const lista = document.querySelector("#lista-evenimente");
const camp = document.querySelector("#input-eveniment");
const descriere = document.querySelector("#descriere");
const contor = document.querySelector("#contor");
const butonAdauga = document.querySelector("#buton-adauga");

function creeazaButon(text, clasa, actiune, id, laClick) {
  const buton = document.createElement("button");
  buton.classList.add(clasa);
  buton.textContent = text;
  buton.setAttribute("data-actiune", actiune);
  buton.setAttribute("data-id", id);
  if (laClick) buton.addEventListener("click", laClick);
  return buton;
}

function creeazaCard(eveniment) {
  const card = document.createElement("div");
  card.classList.add("card");
  const actiuni = document.createElement("div");
  actiuni.classList.add("card-actions");
  if (eveniment.id === idInEditare) {
    const campNume = document.createElement("input");
    campNume.classList.add("card-input");
    campNume.value = eveniment.nume;
    card.appendChild(campNume);
    actiuni.appendChild(
      creeazaButon("Salvează", "btn-edit", "salveaza", eveniment.id, () =>
        salveaza(eveniment.id, campNume.value),
      ),
    );
    actiuni.appendChild(
      creeazaButon("Anulează", "btn-delete", "anuleaza", eveniment.id, () =>
        anuleaza(),
      ),
    );
  } else {
    const titlu = document.createElement("h3");
    titlu.textContent = eveniment.nume;
    const info = document.createElement("p");
    info.textContent =
      eveniment.locuri + " locuri · " + eveniment.pret + " lei";
    card.appendChild(titlu);
    card.appendChild(info);
    actiuni.appendChild(
      creeazaButon("Editează", "btn-edit", "editeaza", eveniment.id),
    );
    actiuni.appendChild(
      creeazaButon("Șterge", "btn-delete", "sterge", eveniment.id),
    );
  }
  card.appendChild(actiuni);
  return card;
}

function randeaza() {
  lista.innerHTML = "";
  evenimente.forEach((eveniment) => lista.appendChild(creeazaCard(eveniment)));
  contor.textContent = evenimente.length;
}

function adauga() {
  if (camp.value === "") {
    descriere.textContent = "Scrie numele evenimentului";
    return;
  }
  const evenimentNou = {
    id: urmatorulId,
    nume: camp.value,
    locuri: 30,
    pret: 50,
  };
  evenimente.push(evenimentNou);
  urmatorulId = urmatorulId + 1;
  descriere.textContent = "Eveniment adăugat!";
  camp.value = "";
  // Exercițiul 8: aici trimiți evenimentul serverului
  trimiteEveniment(evenimentNou);
  randeaza();
}

function sterge(id) {
  evenimente = evenimente.filter((eveniment) => eveniment.id !== id);
  // Exercițiul 9: aici ceri serverului ștergerea
  stergeDePeServer(id);
  randeaza();
}

function editeaza(id) {
  idInEditare = id;
  randeaza();
}

function salveaza(id, numeNou) {
  const index = evenimente.findIndex((eveniment) => eveniment.id === id);
  evenimente[index].nume = numeNou;
  idInEditare = null;
  // Exercițiul 10: aici trimiți serverului numele nou
  modificaPeServer(id, numeNou);
  randeaza();
}

function anuleaza() {
  idInEditare = null;
  randeaza();
}

butonAdauga.addEventListener("click", adauga);

lista.addEventListener("click", (event) => {
  const actiune = event.target.getAttribute("data-actiune");
  const id = Number(event.target.getAttribute("data-id"));
  switch (actiune) {
    case "sterge":
      sterge(id);
      break;
    case "editeaza":
      editeaza(id);
      break;
    default:
      return;
  }
});

randeaza();

/* ===== Exercițiul 5 · GHIDAT · 5 min · Funcția care cere lista =====
   CE FACI: O funcție, cereEvenimente, aduce 5 evenimente de pe server și le pune într-o
     listă globală. Încă nu le pune în pagină.
   PAȘI:
   1. Sus, la nivel global, scrie let evenimenteServer = [];: lista care va ține
      evenimentele de pe server.
   2. Scrie function cereEvenimente(): fetch pe
      "https://jsonplaceholder.typicode.com/todos?_limit=5" și primul .then cu .json().
   3. În al doilea .then, pune în evenimenteServer lista transformată: todos.map(dinTodo).
   4. Tot în al doilea .then, afișează evenimenteServer cu console.log.
   5. Cheamă cereEvenimente(); și compară cu Ținta.
   OUTPUT AȘTEPTAT:
     Console: (5) [{…}, {…}, {…}, {…}, {…}]
     Primul din listă: {id: 101, nume: "delectus aut autem", locuri: 30, pret: 0}
   EXPLICAȚIE:
   - ?_limit=5 — după semnul întrebării, adresa primește o rugăminte pentru server: „dă-mi
     doar 5”. Se numește query string.
   - let evenimenteServer = [] — o variabilă scrisă sus, în afara funcțiilor, se numește
     globală: o văd toate funcțiile. Datele sosesc mai târziu, în ultimul .then, iar acolo
     le pui în ea. Variabila trebuie să fie let, nu const, fiindcă îi dai o valoare nouă.
   INDICIU: let evenimenteServer = [] → o variabilă scrisă sus, în afara funcțiilor, o văd
     toate funcțiile · datele sosesc mai târziu, deci le pui în ea în ultimul .then ·
     ?_limit=5 → după semnul întrebării, serverul primește o rugăminte: doar 5 elemente ·
     todos.map(dinTodo) → fiecare element trece prin funcția din Exercițiul 4 · e aceeași
     cerere ca la Exercițiul 1, doar că ceri o listă.
   GREȘEALĂ FRECVENTĂ: Scrii const evenimenteServer = [] sus: la atribuirea din .then
     JavaScript dă eroarea „Assignment to constant variable”. O listă care se înlocuiește se
     scrie cu let. */

console.log("--- Exercițiul 5 ---");

let evenimenteServer = [];
function cereEvenimente() {
  fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
    .then((raspuns) => raspuns.json())
    .then((todos) => {
      evenimenteServer = todos.map(dinTodo);
      console.log(evenimenteServer);
      // Exercițiul 6, cu tema de acasă: adaugi doar ce nu e deja în listă (după id).
      let adaugate = 0;
      evenimenteServer.forEach((eveniment) => {
        const gasit = evenimente.find(
          (existent) => existent.id === eveniment.id,
        );
        if (gasit === undefined) {
          evenimente.push(eveniment);
          adaugate = adaugate + 1;
        }
      });
      randeaza();
      if (adaugate === 0) {
        descriere.textContent = "Nu e nimic nou";
        return;
      }
      descriere.textContent = "Evenimente în listă: " + evenimente.length;
    })
    .catch(() => {
      descriere.textContent = "Nu am putut încărca lista.";
    });
}
// La Exercițiul 5 chemi aici cereEvenimente();. Din Exercițiul 6 o cheamă butonul,
// așa că apelul de aici îl scoți: altfel evenimentele de pe server apar deja la pornire.
// cereEvenimente();

/* ===== Exercițiul 6 · SINGUR · 4 min · Evenimentele de pe server, în pagină =====
   CE FACI: La click pe „Încarcă de pe server”: pagina scrie „Se încarcă…”, apoi adaugă
     evenimentele de pe server în listă, sau un mesaj de eroare.
   PAȘI:
   1. Scrie function incarcaEvenimente(): în descriere „Se încarcă evenimentele…”, apoi
      cheamă cereEvenimente().
   2. În ultimul .then din cereEvenimente: pune fiecare eveniment din evenimenteServer în
      evenimente (forEach și push).
   3. Tot acolo: randeaza(), apoi în descriere „Evenimente în listă: ” și evenimente.length.
   4. Adaugă .catch cu „Nu am putut încărca lista.”; selectează #buton-server în butonServer
      și ascultă „click”.
   OUTPUT AȘTEPTAT:
     Click pe „Încarcă de pe server” → descrierea scrie „Se încarcă evenimentele…”, apoi apar 5 carduri noi lângă cele 3 ale tale
     Descrierea: „Evenimente în listă: 8”, iar contorul arată 8
     Fără internet → „Nu am putut încărca lista.”
   INDICIU: butonServer.addEventListener("click", incarcaEvenimente) → fără paranteze, ca la
     „Adaugă” · evenimenteServer.forEach((eveniment) => evenimente.push(eveniment)) → pui
     fiecare eveniment în lista ta · randeaza() → redesenează lista (sesiunea 18) ·
     .catch(() => { ... }) → ce faci dacă cererea eșuează · cele trei stări: „Se încarcă…”
     (pending), cardurile (fulfilled), mesajul de eroare (rejected).
   GREȘEALĂ FRECVENTĂ: Apeși de două ori pe buton: aceleași evenimente apar de două ori. E
     normal acum; în temă înveți să nu le mai dublezi. */

console.log("--- Exercițiul 6 ---");

const butonServer = document.querySelector("#buton-server");
function incarcaEvenimente() {
  descriere.textContent = "Se încarcă evenimentele…";
  cereEvenimente();
}
butonServer.addEventListener("click", incarcaEvenimente);

/* ===== Exercițiul 7 · GHIDAT · 5 min · Aceeași cerere, cu async / await =====
   CE FACI: Rescrii prima cerere (Exercițiul 1) cu async / await: același rezultat, dar
     scris pe rând.
   PAȘI:
   1. Scrie async function aduEveniment() { }.
   2. În ea: const raspuns = await fetch("https://jsonplaceholder.typicode.com/todos/1");
   3. Pe linia următoare: const eveniment = await raspuns.json();
   4. Afișează "Eveniment: " și eveniment.title, apoi cheamă aduEveniment();
   5. Compară în Console cu Exercițiul 1: același rezultat?
   OUTPUT AȘTEPTAT:
     Console: Eveniment: delectus aut autem
     Același rezultat ca la Exercițiul 1, dar scris pe rând
   EXPLICAȚIE:
   - async / await nu schimbă ce face cererea, ci doar cum o scrii: fiecare await ține locul
     unui .then din Exercițiul 1. La stretch adaugi try / catch, ca să prinzi greșeala când
     adresa e greșită.
   INDICIU: async function → o funcție care are voie să folosească await · await fetch(...)
     → așteaptă răspunsul, apoi merge la linia următoare · await raspuns.json() → tot un
     Promise, deci tot cu await · fiecare await ține locul unui .then din Exercițiul 1 ·
     fără try / catch deocamdată: îl adăugăm în stretch.
   GREȘEALĂ FRECVENTĂ: Scrii await în afara unei funcții async: JavaScript dă eroarea „await
     is only valid in async functions”. await merge doar în interiorul unei funcții cu async
     în față. */

console.log("--- Exercițiul 7 ---");

async function aduEveniment() {
  const raspuns = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const eveniment = await raspuns.json();
  console.log("Eveniment: " + eveniment.title);
}
aduEveniment();

/* ===== Exercițiul 8 · GHIDAT · 6 min · POST: evenimentul nou, trimis serverului =====
   CE FACI: Când adaugi un eveniment în listă, îl trimiți și serverului, și citești ce
     răspunde: statusul și id-ul primit.
   PAȘI:
   1. Scrie async function trimiteEveniment(eveniment), cu const raspuns = await fetch pe
      /todos de la jsonplaceholder.
   2. Dă lui fetch al doilea argument, un obiect cu method: "POST" și headers: {
      "Content-Type": "application/json" }.
   3. Adaugă în obiect body: JSON.stringify({ title: eveniment.nume }); afișează "Status: "
      și raspuns.status.
   4. Cu await raspuns.json() citește răspunsul și afișează "Id primit de la server: " și
      id-ul.
   5. În adauga, în locul comentariului de la Exercițiul 8, cheamă
      trimiteEveniment(evenimentNou); adaugă „Concert”.
   OUTPUT AȘTEPTAT:
     Scrii „Concert”, apeși „Adaugă” → apare cardul Concert în listă
     Console: Status: 201
     Console: Id primit de la server: 201
   EXPLICAȚIE:
   - Serverul de test nu salvează nimic: răspunde 201 și un id, ca și cum ar fi salvat. De
     asta id-ul e mereu 201 și, după o reîncărcare, serverul tot nu știe de „Concert”.
   INDICIU: fetch(adresa, { method, headers, body }) → al doilea argument e un obiect cu
     opțiunile cererii · method: "POST" → trimiți date noi · headers → informații despre
     cerere; Content-Type spune ce fel de date trimiți · body trebuie să fie text, deci
     JSON.stringify(obiect) · await în fața lui fetch și a lui .json(), ca la Exercițiul 7 ·
     201 = Created: s-a creat ceva · serverul de test nu salvează nimic, doar răspunde ca și
     cum ar fi salvat, de aceea id-ul e mereu 201.
   GREȘEALĂ FRECVENTĂ: Uiți JSON.stringify la body: body primește un obiect, nu text, iar
     serverul primește „[object Object]” în loc de numele evenimentului. */

console.log("--- Exercițiul 8 ---");

async function trimiteEveniment(eveniment) {
  const raspuns = await fetch("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: eveniment.nume }),
  });
  console.log("Status: " + raspuns.status);
  const raspunsServer = await raspuns.json();
  console.log("Id primit de la server: " + raspunsServer.id);
}

/* ===== Exercițiul 9 · SINGUR · 2 min · DELETE: ștergi evenimentul și pe server =====
   CE FACI: Când ștergi un card, trimiți serverului o cerere de ștergere pentru același
     eveniment.
   PAȘI:
   1. Scrie async function stergeDePeServer(id), cu await fetch pe adresa /todos/ de la
      jsonplaceholder, cu id la coadă.
   2. Dă-i opțiunea { method: "DELETE" } și afișează "Șters, status: " și raspuns.status.
   3. În sterge, în locul comentariului de la Exercițiul 9, cheamă stergeDePeServer(id);
      apoi apasă „Șterge”.
   OUTPUT AȘTEPTAT:
     Apeși „Șterge” la un card → cardul dispare din listă
     Console: Șters, status: 200
   INDICIU: await fetch(adresa, { method: "DELETE" }) → ștergi lucrul din adresă; nu ai
     nevoie de body, adresa spune ce ștergi (/todos/2) · raspuns.status → numărul
     răspunsului (200 = a mers).
   GREȘEALĂ FRECVENTĂ: Uiți { method: "DELETE" }: fetch face implicit GET, deci doar citește
     evenimentul în loc să-l șteargă. */

console.log("--- Exercițiul 9 ---");

async function stergeDePeServer(id) {
  const raspuns = await fetch(
    "https://jsonplaceholder.typicode.com/todos/" + id,
    {
      method: "DELETE",
    },
  );
  console.log("Șters, status: " + raspuns.status);
}

/* ===== Exercițiul 10 · SINGUR · 2 min · PUT: modifici evenimentul și pe server =====
   CE FACI: Când salvezi un nume nou la „Editează”, trimiți serverului noua versiune a
     evenimentului.
   PAȘI:
   1. Scrie async function modificaPeServer(id, numeNou): await fetch pe /todos/ cu id la
      coadă, method "PUT", headers ca la POST.
   2. Ca body, trimite JSON.stringify({ id: id, title: numeNou }) și afișează „Modificat,
      status: ” și statusul.
   3. În salveaza, în locul comentariului de la Exercițiul 10, cheamă modificaPeServer(id,
      numeNou); apoi editează un card.
   OUTPUT AȘTEPTAT:
     Apeși „Editează”, scrii alt nume, apeși „Salvează” → cardul se desenează cu numele nou
     Console: Modificat, status: 200
   INDICIU: PUT e ca POST, dar adresa spune ce modifici (/todos/2) și method e "PUT" · body
     trebuie să fie text, deci JSON.stringify · 200 = a mers · serverul de test nu salvează
     nimic, doar răspunde.
   GREȘEALĂ FRECVENTĂ: Scrii method: "POST" în loc de "PUT": serverul crede că adaugi un
     eveniment nou, nu că modifici unul existent. */

console.log("--- Exercițiul 10 ---");

async function modificaPeServer(id, numeNou) {
  const raspuns = await fetch(
    "https://jsonplaceholder.typicode.com/todos/" + id,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: id, title: numeNou }),
    },
  );
  console.log("Modificat, status: " + raspuns.status);
}

/* ===== Exercițiul 11 · SINGUR · 7 min · Caută în toate evenimentele =====
   CE FACI: Un câmp de căutare filtrează lista, iar căutarea merge în toate evenimentele:
     ale tale și cele aduse de pe server.
   PAȘI:
   1. În evenimente.html adaugă un câmp: clasa form-input, id-ul input-cauta, placeholder
      „Caută un eveniment”.
   2. Scrie function randeazaFiltrate(text): cu filter, păstrează evenimentele al căror nume
      conține textul.
   3. În ea, golește lista, desenează cardurile păstrate cu forEach și scrie în contor câte
      au rămas.
   4. Ascultă "input" pe câmp și cheamă randeazaFiltrate cu ce e scris în el.
   5. Apasă „Încarcă de pe server” și caută „fugiat” (vine de pe server), apoi „work” (e al
      tău).
   OUTPUT AȘTEPTAT:
     Scrii „work” → rămâne doar Workshop CSS, iar contorul arată 1
     Apeși „Încarcă de pe server”, apoi cauți „fugiat” → rămâne doar „fugiat veniam minus”, adus de pe server
     Câmpul gol → apar din nou toate evenimentele: ale tale și cele de pe server
   EXPLICAȚIE:
   - Lista evenimente are acum și cele 3 ale tale, și cele aduse de pe server (le-ai pus în
     ea la Exercițiul 6). De aceea filter caută în toate, fără să-i spui nimic în plus.
   INDICIU: eveniment.nume.toLowerCase().includes(text.toLowerCase()) → true dacă numele
     conține textul, fără să conteze literele mari (sesiunea 20) · evenimente.filter(...) →
     o listă nouă, doar cu cele găsite · lista.innerHTML = "" → golești lista înainte să
     desenezi (sesiunea 17) · lista.appendChild(creeazaCard(eveniment)) → cardul din codul
     gata scris · contor.textContent = filtrate.length · câmpul gol găsește tot:
     includes("") e mereu true · lista evenimente are și evenimentele tale, și pe cele aduse
     de pe server, deci căutarea le vede pe amândouă.
   GREȘEALĂ FRECVENTĂ: Uiți toLowerCase: „work” nu găsește „Workshop CSS”, pentru că W mare
     și w mic sunt litere diferite pentru JavaScript. */

console.log("--- Exercițiul 11 ---");

// În evenimente.html, lângă câmpul „Numele evenimentului”:
// <input class="form-input" id="input-cauta" type="text" placeholder="Caută un eveniment" />
const campCauta = document.querySelector("#input-cauta");

function randeazaFiltrate(text) {
  const filtrate = evenimente.filter((eveniment) =>
    eveniment.nume.toLowerCase().includes(text.toLowerCase()),
  );
  lista.innerHTML = "";
  filtrate.forEach((eveniment) => lista.appendChild(creeazaCard(eveniment)));
  contor.textContent = filtrate.length;
}

campCauta.addEventListener("input", () => randeazaFiltrate(campCauta.value));

/* ===== TEMĂ DE ACASĂ · setTimeout, apoi evenimente fără dubluri =====
   CE FACI: Studiezi setTimeout singur, din resursele prezentării, apoi repari dublurile din
     „Încarcă de pe server”.
   PAȘI:
   1. Citește despre setTimeout în resursele prezentării (MDN · setTimeout), înainte să
      scrii cod.
   2. Scrie console.log("Pagina se vede"); apoi setTimeout cu o funcție arrow care afișează
      "Evenimentele au sosit" după 2000 ms.
   3. Sub setTimeout scrie console.log("Poți da click"); rulează și notează în ce ordine
      apar liniile.
   4. Schimbă 2000 în 0: „Evenimentele au sosit” apare tot ultimul? Scrie de ce, într-o
      propoziție (coada browserului).
   5. Apasă de două ori „Încarcă de pe server” și vezi evenimentele duble în listă.
   6. În ultimul .then din cereEvenimente, adaugă un eveniment doar dacă find nu găsește
      deja unul cu același id.
   7. Dacă nu s-a adăugat nimic, scrie în descriere „Nu e nimic nou”.
   8. Trimite lucrul pe GitHub: branch sesiunea-21, Pull Request unit în main.
   OUTPUT AȘTEPTAT (exemplu):
     Console: Pagina se vede, apoi Poți da click, iar după 2 secunde Evenimentele au sosit
     Cu 0 în loc de 2000: ordinea rămâne aceeași, „Evenimentele au sosit” apare tot ultimul
     Al doilea click pe „Încarcă de pe server” → descrierea „Nu e nimic nou”, lista rămâne la 8 evenimente
   INDICIU: setTimeout(funcție, milisecunde) → întâi funcția, apoi timpul · 1000 de
     milisecunde = 1 secundă · setTimeout nu oprește codul: JavaScript merge mai departe la
     linia următoare, iar funcția așteaptă în coada browserului ·
     evenimente.find((eveniment) => eveniment.id === nou.id) → găsește evenimentul cu
     același id, sau undefined dacă nu există · evenimentele de pe server au id 101-105,
     deci un al doilea click aduce aceleași id-uri.
   GREȘEALĂ FRECVENTĂ: Pui timpul înaintea funcției, setTimeout(2000, () => ...): setTimeout
     cere întâi funcția, apoi milisecundele, iar JavaScript dă eroare. La dubluri: includes
     compară obiectele, nu id-urile, deci tot adaugă dubluri; compară id-urile, cu find. */

console.log("--- Tema de acasă ---");
console.log("Pagina se vede");
setTimeout(() => {
  console.log("Evenimentele au sosit");
}, 2000);
console.log("Poți da click");
// Cu 0 în loc de 2000, „Evenimentele au sosit” apare tot ultimul: setTimeout pune funcția
// în coada browserului, iar ea rulează abia după ce se termină codul care rulează acum.

// Fără dubluri: soluția e în cereEvenimente (Exercițiul 5), în ultimul .then:
// find caută un eveniment cu același id, iar dacă nu s-a adăugat nimic, descrierea scrie „Nu e nimic nou”.
