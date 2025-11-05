# la-mia-dashboard 

> Mockup di una dashboard frontend moderna costruita con React e Material-UI per la visualizzazione di recensioni e statistiche.

## 🚀 Prerequisiti

  * **Linguaggio di programmazione:** [Node.js](https://nodejs.org/) (versione 18.x o superiore consigliata, come indicato dalla dipendenza da Vite 7+).
  * **Package Manager:** `npm` (utilizzato per generare `package-lock.json`) o `yarn`.
  * **Database:** Nessuno. Il progetto utilizza dati statici importati da `src/data/mockData.js`.
  * **Variabili d'ambiente:** Nessuna. Non è richiesto alcun file `.env` per l'esecuzione, come si evince dall'assenza di un file `.env.example` e dall'uso di dati mock.

## ⚙️ Installazione

Segui questi passaggi per configurare il progetto in locale.

1.  **Clona il repository:**
    ```bash
    git clone https://github.com/federicoferrulli/dashboard-react.git
    cd dashboard-react
    ```
2.  **Installa le dipendenze:**
    Utilizza `npm` per installare le dipendenze elencate nel `package.json`.
    ```bash
    npm install
    ```
3.  **Configurazione dell'ambiente:**
    Non è necessario nessun passaggio di configurazione. Il progetto è pronto per essere avviato.

## ▶️ Esecuzione e Utilizzo

  * **Avviare l'applicazione in modalità sviluppo:**
    Questo comando avvierà il server di sviluppo Vite.
    ```bash
    npm run dev
    ```
  * **Utilizzo:**
    Una volta avviato il server, apri il tuo browser e naviga all'indirizzo `http://localhost:5173` (o qualsiasi altro URL locale indicato nel tuo terminale da Vite). Vedrai la dashboard caricata con i dati mock.

## 📂 Struttura del Progetto

Ecco una panoramica della struttura delle cartelle e dei file principali del progetto:

```
dashboard-react/
├── public/
│   └── vite.svg            # Icona pubblica
├── src/
│   ├── components/
│   │   ├── dashboard/      # Componenti per la dashboard
│   │   │   ├── RatingBreakdown.jsx
│   │   │   └── StatCard.jsx
│   │   ├── layouts/        # Componenti per la struttura (layout)
│   │   │   ├── MainContent.jsx
│   │   │   └── Sidebar.jsx
│   │   └── reviews/        # Componenti per le recensioni
│   │       └── ReviewCard.jsx
│   ├── data/
│   │   └── mockData.js     # Dati statici (mock) per l'app
│   ├── App.jsx             # Componente App principale (layout)
│   ├── main.jsx            # Entry point dell'applicazione React
│   └── theme.js            # Definizione del tema Material-UI
├── .gitignore              # File ignorati da Git
├── eslint.config.js        # Configurazione di ESLint
├── index.html              # Template HTML principale
├── package.json            # Dipendenze e script del progetto
├── package-lock.json       # Lockfile delle dipendenze npm
└── vite.config.js          # Configurazione di Vite
```
