# StudentHub - Projekt Zaliczeniowy

Aplikacja wspomagająca życie studenta. Pozwala na:
- Obliczanie średniej ważonej ocen.
- Zarządzanie listą zadań z podziałem na kategorie (projekty, sprawozdania, nauka).
- Śledzenie postępów w nauce.

## Technologie
- **Angular 19** (Standalone Components)
- **TypeScript**
- **Docker**
- **CSS** (Brak zewnętrznych bibliotek UI)

## Struktura i Dokumentacja Kodu

Projekt został podzielony na warstwy, aby oddzielić logikę biznesową od widoku. Główny nacisk położono na użycie Czystych Funkcji (Pure Functions).

### 1. Logika Biznesowa - Czyste Funkcje (`src/app/core/logic`)

Kluczowym elementem projektu jest implementacja logiki przy użyciu **funkcji czystych (Pure Functions)**. Gwarantuje to przewidywalność kodu i ułatwia testowanie.

### 1. Logika Biznesowa - Zaimplementowane Funkcje (`src/app/core/logic`)

W projekcie zaimplementowano następujące **funkcje czyste**:

#### Moduł Ocen (`grades.logic.ts`)
*   `calculateAverage(grades: Grade[]): number`
    *   **Działanie**: Oblicza średnią ważoną z listy ocen. Pomija oceny z wagą 0.
    *   **Immutability**: Nie modyfikuje tablicy wejściowej.
*   `getClassification(average: number): string`
    *   **Działanie**: Zamienia liczbę na opis słowny (np. 4.5 -> "Bardzo Dobry").
*   `addGrade(grades: Grade[], grade: Grade): Grade[]`
    *   **Działanie**: Tworzy nową tablicę zawierającą wszystkie poprzednie oceny plus nową.
*   `removeGrade(grades: Grade[], id: string): Grade[]`
    *   **Działanie**: Zwraca nową tablicę bez oceny o podanym ID.

#### Moduł Zadań (`tasks.logic.ts`)
*   `addTask(tasks: Task[], task: Task): Task[]`
    *   **Działanie**: Dołącza nowe zadanie do listy.
*   `toggleTaskCompletion(tasks: Task[], id: string): Task[]`
    *   **Działanie**: Tworzy nową listę zadań, w której zadanie o podanym ID ma odwróconą flagę `completed`. Używa `map()`.
*   `removeTask(tasks: Task[], id: string): Task[]`
    *   **Działanie**: Filtruje listę usuwając zadanie o wskazanym ID.
*   `filterTasksByCategory(tasks: Task[], category: string): Task[]`
    *   **Działanie**: Zwraca podzbiór zadań pasujących do wybranej kategorii.
*   `getPendingTasksCount(tasks: Task[]): number`
    *   **Działanie**: Zlicza zadania, które nie są jeszcze wykonane.

### 2. Zarządzanie Stanem (`src/app/core/services`)
- `student-state.service.ts`: Serwis Angularowy trzymający stan aplikacji. Wykorzystuje `BehaviorSubject` i bibliotekę `RxJS`. Łączy komponenty z czystą logiką.

### 3. Komponenty (`src/app/features`)
Komponenty są odpowiedzialne tylko za wyświetlanie danych i odbieranie akcji od użytkownika.
- `dashboard.component`: Główny widok spina wszystkie inne komponenty.
- `grades/`: Komponenty do dodawania i wyświetlania listy ocen.
- `tasks/`: Komponenty do listy zadań ("To-Do").

### 4. Modele (`src/app/core/models`)
Proste interfejsy TypeScript definujące kształt danych (np. `Grade`, `Task`).

## Uruchomienie (Docker)

Aplikacja jest w pełni skonteneryzowana. Aby ją uruchomić:

1. Zbuduj obraz:
```bash
docker build -t student-hub .
```

2. Uruchom kontener:
```bash
docker run -p 8080:80 student-hub
```

Aplikacja dostępna pod: [http://localhost:8080](http://localhost:8080)

## Uruchomienie Lokalne (Developerskie)

Wymagane Node.js:
```bash
npm install
npm start
```
Adres: [http://localhost:4200](http://localhost:4200)

## Autor
**Adam Krawczyk**  
Nr albumu: **173647**
