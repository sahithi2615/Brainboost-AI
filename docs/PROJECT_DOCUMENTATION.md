# BRAINBOOST AI
## Smart Brain Training and Learning Platform
### Mini Project Documentation

## Abstract
BrainBoost AI is a web-based brain-training platform designed to help users practise arithmetic, logical reasoning, memory and puzzle-solving skills. The application provides user accounts, interactive challenges, difficulty levels, experience points, badges, a leaderboard and personal progress history. The first implementation uses a rule-based question generator and performance-based reward logic. The platform is developed using HTML, CSS and JavaScript for the frontend, Python Flask for backend services and PostgreSQL for persistent storage.

## 1. Introduction
Reasoning, numerical fluency, memory and problem-solving are useful skills in education and everyday decision-making. BrainBoost AI brings short practice activities together in one accessible website. Users can select a category, attempt questions and review their progress.

## 2. Problem Statement
Learning practice is often spread across separate resources. Users may also find it difficult to maintain motivation or track their practice consistently. BrainBoost AI addresses this by providing a single platform with interactive exercises and visible progress indicators.

## 3. Objectives
- Provide arithmetic, reasoning, memory and puzzle activities.
- Offer multiple difficulty levels.
- Save user attempts and scores.
- Motivate practice through XP, levels and badges.
- Display leaderboard and personal activity history.
- Provide a responsive public website.

## 4. Scope
The prototype supports account creation, login, four practice categories, question generation, answer checking, XP rewards, milestone badges, leaderboard and attempt history. It is suitable as an educational mini-project demonstration. It is not a clinical cognitive assessment and does not measure IQ.

## 5. Existing System and Proposed System
Existing practice may require users to switch between different quiz sites or manually record progress. The proposed system combines several practice categories with account-based progress tracking and gamification.

## 6. Technologies Used
- HTML5: page structure.
- CSS3: responsive layout and visual design.
- JavaScript: interactive quiz interface and API requests.
- Python: backend programming language.
- Flask: routing, sessions and REST-style endpoints.
- PostgreSQL: persistent user, attempt and badge records.
- Chart.js: reserved for future progress visualizations.
- GitHub: source-code version control.
- Render: proposed public deployment platform.

## 7. System Architecture
Browser frontend → Flask application → PostgreSQL database. JavaScript sends requests to Flask endpoints. Flask validates input, generates questions, checks answers and stores results in PostgreSQL.

## 8. Modules
### 8.1 Authentication
Users register with name, email and password. Passwords are stored as hashes. Login establishes a session.
### 8.2 Arithmetic
Generates addition, subtraction, multiplication and division questions.
### 8.3 Reasoning
Generates number-sequence questions.
### 8.4 Memory
Presents a digit sequence for a short timed display, then hides it and allows the user to enter the sequence from memory.
### 8.5 Puzzles
Generates simple number-based reasoning questions.
### 8.6 Gamification
Correct answers award XP. XP determines the user's level. Milestone badges are awarded for activity and XP thresholds.
### 8.7 Leaderboard and History
Displays the highest-XP users and recent personal attempts.

## 9. Database Design
### users
id (primary key), name, email (unique), password_hash, xp, created_at.
### attempts
id (primary key), user_id (foreign key), category, difficulty, question_text, user_answer, correct_answer, is_correct, points, created_at.
### user_badges
id (primary key), user_id (foreign key), badge_code, earned_at. A unique constraint prevents duplicate badges for the same user.

## 10. Main API Endpoints
- POST /register – register a user.
- POST /login – authenticate a user.
- POST /logout – end a session.
- GET /api/dashboard – retrieve user statistics.
- POST /api/question – generate a question.
- POST /api/answer – check an answer and save the attempt.
- GET /api/leaderboard – retrieve top users.
- GET /api/history – retrieve recent attempts.

## 11. Workflow
1. User opens the website.
2. User registers or logs in.
3. User selects a practice category and difficulty.
4. Backend generates a question.
5. User submits an answer.
6. Backend checks the answer and saves the attempt.
7. Correct answers add XP and may unlock badges.
8. Dashboard refreshes with updated progress.

## 12. Testing Plan
- Verify valid and invalid registration.
- Verify login with correct and incorrect credentials.
- Verify all four categories generate questions.
- Verify correct and incorrect answers.
- Verify XP changes only for correct answers.
- Verify badge milestones.
- Verify leaderboard ordering.
- Verify history is restricted to the logged-in user.
- Test responsive layout on desktop and mobile.

## 13. Limitations
- Question generation is rule-based, not a trained AI model.
- The memory module needs timed hiding for a complete recall experience.
- The prototype has no email verification or password reset.
- Deployment requires a PostgreSQL database and a configured DATABASE_URL.
- No anti-cheating or advanced assessment mechanism is included.

## 14. Future Enhancements
- Add a genuine AI tutor to explain answers.
- Add timed memory cards and visual sequence games.
- Add more question templates and multilingual support.
- Add charts for category-wise progress.
- Add daily streaks, timed tournaments and classroom groups.
- Add accessibility features and keyboard navigation.

## 15. Conclusion
BrainBoost AI demonstrates how a web application can combine interactive learning exercises with account-based progress tracking and gamification. The project provides a foundation for future intelligent learning features while remaining small enough for a mini-project prototype.

## References
- Python documentation: https://docs.python.org/3/
- Flask documentation: https://flask.palletsprojects.com/
- PostgreSQL documentation: https://www.postgresql.org/docs/
- MDN Web Docs: https://developer.mozilla.org/
