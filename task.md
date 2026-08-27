

# Pharmacy Student Hub Frontend Tasks

## 1. Product Definition

- [x] Build a frontend-first Pharmacy Student Hub for undergraduate pharmacy students.
- [x] Support the core journey: discover a course, open its materials, practice questions, and track progress.
- [x] Use realistic pharmacy education content instead of generic placeholder copy.
- [x] Represent backend-dependent features with believable UI states and sample data.
- [x] Keep the code modular, beginner-friendly, and easy to extend with authentication, APIs, databases, and AI later.

### Phase One Output: Product Foundation

**Product:** A professional, friendly learning hub built specifically for pharmacy students.

**Primary users:** Undergraduate students who need organized course materials, examination preparation, practical guidance, and study planning.

**Core promise:** Give pharmacy students one reliable place to find learning resources, study with structure, practise what they know, and monitor progress.

**Primary user journey:**

1. Discover a course or resource from Home, Courses, or Explore.
2. Open the course workspace and review topics and materials.
3. Use notes, past questions, quizzes, or practical guides to study.
4. Return to the Dashboard or Study Planner to continue learning and track progress.

**Frontend boundary:** Authentication, saved progress, AI responses, community activity, and other backend features will use realistic sample states until services are connected.

**Product principles:** Clear navigation, calm healthcare-education identity, consistent components, realistic pharmacy content, responsive layouts, and a structure that can grow without unnecessary complexity.

## 2. Information Architecture

- [x] Define the route and page hierarchy before implementation.
- [x] Add primary navigation for Home, Courses, Resources, Practice, AI Assistant, and Explore.
- [x] Group Resources under Study Materials, Past Questions, and Practicals.
- [x] Group Practice under Quizzes and Mock Exams.
- [x] Group Explore under Community, News, Opportunities, and Career.
- [x] Add user menu entries for Dashboard, Profile, Settings, and Logout.
- [x] Ensure every major page has a clear next action and connects to the student learning journey.

### Phase Two Output: Information Architecture

**Primary navigation:**

| Navigation item | Destination | Secondary destinations |
| --- | --- | --- |
| Home | `/` | None |
| Courses | `/courses` | Course details: `/courses/:courseId` |
| Resources | `/resources` | Study Materials, Past Questions, Practicals |
| Practice | `/practice` | Quizzes, Mock Exams, Quiz session |
| AI Assistant | `/assistant` | New chat, conversation history |
| Explore | `/explore` | Community, News, Opportunities, Career |

**Supporting routes:**

- `/dashboard` for the student's personal learning space.
- `/planner` for weekly planning, goals, tasks, and examinations.
- `/about` for the platform story, mission, vision, and goals.
- `/contact` for contact, FAQs, and social links.
- `/auth/login`, `/auth/signup`, and `/auth/forgot-password` for authentication UI.
- `/profile` and `/settings` for future account management.

**Resource hierarchy:** Resources > Study Materials, Past Questions, Practicals.

**Practice hierarchy:** Practice > Quizzes, Mock Exams, Quiz session.

**Explore hierarchy:** Explore > Community, News, Opportunities, Career.

**Core navigation flow:** Home -> Courses -> Course details -> Materials -> Practice -> Dashboard or Planner.

**Navigation rules:** Keep the header focused on the six primary destinations, expose grouped pages through dropdowns or secondary navigation, and give each page one obvious next action that advances the core learning flow.

## 3. Design System

- [x] Establish shared design tokens for primary, secondary, accent, background, surface, border, and text colors.
- [x] Use a calm healthcare and education visual identity with strategic green and yellow accents.
- [x] Define readable typography for headings, body text, buttons, labels, and helper text.
- [x] Create reusable components for navigation, buttons, cards, inputs, search, filters, badges, sidebars, progress bars, and modals.
- [x] Keep spacing, border radius, icons, shadows, and interaction states consistent across pages.
- [x] Avoid excessive gradients, animations, shadows, glassmorphism, and bright colors.

### Phase Three Output: Design System

#### Visual Direction

Use a calm, editorial healthcare-education style: generous white space, strong dark headings, quiet surfaces, compact information cards, and green actions with yellow highlights. Bootstrap provides the responsive grid and utility foundation, while custom CSS variables and component classes provide the Pharmacy Hub identity.

#### Color Tokens

| Token | Value | Use |
| --- | --- | --- |
| Primary | `#14532D` | Header, main headings, primary actions |
| Secondary | `#2F7D32` | Links, progress, selected states, healthcare accents |
| Accent | `#E0A800` | Important calls to action, opportunities, highlights |
| Success | `#3F7D58` | Completed work and positive progress |
| Background | `#F5F8F3` | Application shell and page backgrounds |
| Surface | `#FFFFFF` | Cards, forms, navigation surfaces |
| Border | `#D9E2E0` | Dividers, inputs, card outlines |
| Text | `#17232B` | Body copy and high-contrast content |
| Muted text | `#607078` | Metadata, helper text, secondary descriptions |

Use green for trust and progression, yellow for highlights and attention, with color never serving as the only way to communicate status.

#### Typography

- Headings: `Plus Jakarta Sans`, with a clear weight contrast for page titles and section headings.
- Body and interface text: `Source Sans 3`, selected for readability in dense academic content.
- Page title: 2.25rem desktop, 1.75rem mobile.
- Section heading: 1.375rem desktop, 1.2rem mobile.
- Body text: 1rem with approximately 1.5 line height.
- Small labels and metadata: 0.8125rem, with readable contrast and no excessive letter spacing.
- Buttons: 0.9375rem, medium weight, sentence case.

#### Component Rules

- Use Bootstrap containers, rows, columns, breakpoints, forms, and accessibility utilities as the structural base.
- Create shared custom classes for the navbar, primary and secondary buttons, course cards, resource cards, filter bars, badges, sidebars, progress bars, and modals.
- Use a consistent 8px spacing rhythm and a modest 8px card radius.
- Use thin borders and restrained shadows only when they clarify grouping or elevation.
- Use familiar icons with accessible labels and never rely on an icon alone for an unfamiliar action.
- Define hover, focus-visible, active, disabled, loading, empty, and error states for every interactive component.
- Keep cards focused on one item or action and avoid placing card collections inside another card container.

#### Interaction and Motion

- Use short transitions for buttons, links, filters, and navigation states.
- Reserve larger motion for page entry or meaningful progress changes.
- Respect `prefers-reduced-motion` and keep all interactions usable without animation.
- Keep focus indicators visible against both the green and light surfaces.

#### Implementation Boundary

- Use semantic HTML for page structure and Bootstrap 5 for responsive layout and accessible base components.
- Use plain CSS custom properties for the design tokens and component styling.
- Use JavaScript only for navigation toggles, filtering, tabs, quiz state, planner interactions, and other lightweight frontend behavior.
- Keep content, UI components, and page-specific behavior separated so a future backend can replace sample data without redesigning the interface.

## 4. Shared Application Shell

- [x] Build a responsive header with logo, primary navigation, authentication actions, and profile access.
- [x] Add responsive menus and dropdowns for secondary navigation.
- [x] Create a consistent footer with platform description, important links, resources, contact, social placeholders, and copyright.
- [x] Define loading, empty, error, hover, focus, disabled, and active states for shared UI.
- [x] Verify keyboard accessibility, readable contrast, semantic structure, and visible focus states.

### Phase Four Output: Shared Application Shell

#### Header Structure

- Use a semantic `<header>` containing a `<nav>` landmark and the Pharmacy Hub wordmark.
- Keep the desktop header focused on Home, Courses, Resources, Practice, AI Assistant, and Explore.
- Provide Login and Sign Up actions for visitors, then replace them with the profile trigger when a student is signed in.
- Use dropdown menus for Resources, Practice, and Explore so the header does not become a list of every route.
- On smaller screens, collapse primary navigation into a menu button with an accessible label and an explicit expanded state.
- Keep the active route visibly distinct and expose the current page with `aria-current="page"`.

#### Secondary Navigation

- Resources menu: Study Materials, Past Questions, Practicals.
- Practice menu: Quizzes, Mock Exams.
- Explore menu: Community, News, Opportunities, Career.
- Profile menu: Dashboard, Profile, Settings, Logout.
- Close menus on selection, Escape, or focus moving outside the menu; preserve keyboard navigation through all menu items.

#### Footer Structure

- Use a semantic `<footer>` with the platform description and a compact link hierarchy.
- Include About, Contact, Courses, Study Materials, Past Questions, Practicals, and Career links.
- Include email and social placeholders without implying that unsupported channels are functional.
- Keep the copyright line and future legal links visually secondary.

#### Responsive Behavior

- Use Bootstrap 5 breakpoints and containers to keep the shell centered and readable on wide screens.
- Switch to a single-column mobile menu before navigation labels become crowded.
- Preserve comfortable tap targets and avoid horizontal scrolling on phones.
- Allow footer link groups to stack naturally while keeping the most important actions near the top.

#### Shared UI States

- Loading: show stable skeleton or progress placeholders that do not shift the layout.
- Empty: explain what is missing and provide one useful next action, such as Browse Courses.
- Error: state what failed, keep the message concise, and provide a retry or return action.
- Hover and active: use restrained color and border changes that do not depend on motion alone.
- Focus: show a high-contrast focus ring on every keyboard-accessible control.
- Disabled: reduce emphasis while retaining readable text and an explanatory state where needed.

#### Accessibility Contract

- Use semantic landmarks, ordered headings, descriptive link text, labels for all form controls, and alt text for meaningful images.
- Maintain readable contrast for body text, metadata, buttons, borders, and focus indicators.
- Ensure dropdowns, the mobile menu, and profile actions work with keyboard and screen-reader interaction.
- Keep the interface usable at increased text size and with reduced motion enabled.
- Test the shell independently before composing page-specific content inside it.

## 5. Home Page

- [x] Add a hero section explaining that the platform brings pharmacy study resources together.
- [x] Include primary and secondary calls to action for exploring courses and starting learning.
- [x] Add quick-access cards for Courses, Study Materials, Past Questions, Practicals, Quizzes, and Study Planner.
- [x] Add featured course cards with course code, title, description, level, semester, and action.
- [x] Add popular and recently added resources.
- [x] Add platform benefits, realistic student testimonials, and a final call to action.
- [x] Ensure the homepage order and content support the intended student journey.

### Phase Five Output: Homepage Blueprint

Build the homepage as the first orientation point for a pharmacy student. The page should move from broad purpose to immediate study actions, then to proof of useful content and a clear next step.

#### Exact Section Order

1. **Header and navigation:** Pharmacy Hub logo, six primary navigation items, Login, Sign Up, and the future profile trigger.
2. **Hero:** Use the headline "Everything a Pharmacy Student Needs in One Place." Add a concise explanation, an `Explore Courses` primary action, and a `Start Learning` secondary action.
3. **Hero visual:** Show a purposeful study workspace visual, such as a course progress snapshot beside a pharmacy notes and practical materials preview. Keep it specific to pharmacy education and avoid generic stock-template imagery.
4. **Quick access:** Present six compact actions for Courses, Study Materials, Past Questions, Practicals, Quizzes, and Study Planner.
5. **Featured courses:** Show cards for examples such as Pharmacology I, Pharmaceutical Chemistry, Pharmaceutics, and Human Anatomy. Each card includes code, title, level, semester, short description, and View Course.
6. **Popular resources:** Separate recently added materials from frequently accessed notes. Include resource type, course, date or usage metadata, and an open action.
7. **Platform benefits:** Explain organized resources, examination practice, practical preparation, and structured study planning in four short benefit blocks.
8. **Student testimonials:** Use clearly identified frontend sample testimonials from pharmacy students, with name, level, and concise context.
9. **Final call to action:** Invite visitors to join the platform, explore courses, or begin studying. Use one dominant action and one quieter alternative.
10. **Footer:** Include the platform description, important links, resource links, contact, social placeholders, and copyright.

#### Homepage Content Rules

- Keep the first viewport focused on the platform promise, the two primary actions, and a glimpse of the pharmacy-specific learning experience.
- Make the next action after every major section explicit: browse, open, read, practise, or plan.
- Use sample data that can later be replaced by course, resource, progress, and testimonial APIs.
- Keep course and resource cards consistent with the shared design system and avoid nesting cards inside cards.
- Use semantic section headings and accessible labels for every icon-only or image-based control.
- Make the quick-access grid and featured-course grid collapse cleanly on mobile without losing the intended order.

## 6. Courses

- [x] Build a course browsing page with heading, search, level filters, semester filters, and a scannable grid.
- [x] Create course cards showing code, title, level, semester, description, and View Course action.
- [x] Build a course details page with a course sidebar for overview, topics, notes, materials, and practice questions.
- [x] Add course description, progress indicator, topic list, study materials, and recommended resources.

### Phase Six Output: Courses Blueprint

#### Course Catalog

- Page heading: `Find your next course` with supporting copy focused on organized pharmacy study.
- Provide a prominent search field that searches course code, title, and description.
- Provide level and semester filters, with an `All` option and a clear reset action.
- Show the result count and an empty state when no course matches the current search or filters.
- Use a responsive grid that shows one column on narrow screens, two on medium screens, and three on wide screens.
- Keep filter controls usable on mobile by allowing them to wrap or open in a compact filter panel.

#### Course Card Contract

Each course record should support:

- Course code, such as `PHA 201`.
- Course title, such as `Pharmacology I`.
- Level and semester labels.
- A short pharmacy-specific description.
- A stable course identifier for the future `/courses/:courseId` route.
- A primary `View Course` action and a visible active or saved state when applicable.

Use starter sample courses including Introduction to Pharmacy, Pharmaceutical Chemistry, Pharmacology, Pharmaceutics, Anatomy, and Physiology. Keep the content data separate from the card component so an API can replace it later.

#### Course Details Workspace

- Use a two-region learning layout on desktop: a left course navigation sidebar and a main content area.
- The sidebar sections are Overview, Topics, Notes, Materials, and Practice Questions.
- Keep the selected sidebar section visible through an active style and `aria-current` where appropriate.
- On mobile, convert the sidebar into a labelled select, accordion, or horizontal section navigation that does not force horizontal scrolling.
- The main area starts with the course title, course code, level, semester, and a concise description.
- Show a progress indicator with a percentage and a text alternative such as `4 of 10 topics completed`.
- Present topics in a clear sequence with completion state and a direct action to open the next topic.
- Present study materials with type, title, course relation, and an action to read or open.
- Add recommended resources and a clear next action to move into practice questions.

#### Course Interaction Rules

- Search and filters update visible results without requiring a backend.
- Course cards and View Course actions preserve the selected course identifier.
- Sample progress can be displayed but must be labelled as frontend data until persistence exists.
- Use loading, no-results, and unavailable-course states without shifting the main layout.
- Keep every action keyboard accessible and make focus visible within the catalog and course workspace.

## 7. Resources and Practicals

- [x] Build a resource library with search, category filters, and resource cards.
- [x] Support Lecture Notes, PDFs, Slides, Handouts, Textbooks, and External Resources categories.
- [x] Clearly identify resource type and provide useful metadata and actions.
- [x] Build the Practicals and Laboratory page with guides, procedures, experiments, apparatus, safety, and practical questions.
- [x] Give each practical a clear educational information structure.

### Phase Seven Output: Resources and Practicals Blueprint

#### Resource Library

- Page heading: `Study materials, ready when you are` with a short explanation of the library's academic purpose.
- Provide a search field covering resource title, course, topic, and author or lecturer where available.
- Provide category filters for Lecture Notes, PDFs, Slides, Handouts, Textbooks, and External Resources.
- Add useful supporting filters for course, level, semester, and most recent or most accessed sorting.
- Show result count, active filter state, clear-filter action, and a no-results state with a Browse Courses or Clear Filters action.
- Use a responsive resource grid or list that remains scannable on mobile and desktop.

#### Resource Card Contract

Each resource record should support:

- Stable resource identifier and future course relation.
- Title and concise description or topic summary.
- Clearly visible type badge, such as `PDF`, `Lecture note`, or `Practical guide`.
- Related course, level, semester, page count or duration where relevant, and date added or access count.
- A primary `Open Resource` action and an optional save or download action represented as frontend behavior until storage exists.

Use pharmacy-specific examples such as `Autonomic Nervous System Notes`, `Titration of Acids and Bases`, `Tablet Compression Slides`, and `Pharmacognosy Field Guide`. Keep resource data separate from presentation components for future API integration.

#### Practicals and Laboratory Page

- Page heading: `Prepare for the laboratory` with an educational and professional introduction.
- Organize content by Practical Guides, Laboratory Procedures, Experiments, Apparatus, Laboratory Safety, and Practical Questions.
- Give each practical a clear structure: objective, required apparatus or materials, procedure, observations, expected result, safety notes, and review questions where applicable.
- Mark safety-critical information with text and an accessible status treatment, never color alone.
- Include search and category filtering so students can find a procedure quickly before a laboratory session.
- Provide actions to open a guide, review the procedure, view related resources, and practise questions.
- Connect each practical to its course and topic so students can move naturally from course content to laboratory preparation.

#### Interaction and Data Rules

- Search and filters update sample results locally without requiring a backend.
- Resource and practical records should use stable identifiers and explicit types so they can later map to API responses.
- Clearly distinguish unavailable downloads, external links, and frontend-only sample resources.
- Preserve the user's selected filters when returning from a resource detail view where practical.
- Provide loading, empty, error, and unavailable-resource states without changing the layout dimensions.
- Keep all filter controls, cards, badges, links, and actions keyboard accessible with visible focus states.

## 8. Assessment and Planning

- [x] Build a Past Questions page with filters for level, semester, course, year, and examination type.
- [x] Display course, year, examination type, question count, and View action for each paper.
- [x] Build a Practice page for course practice, quick quizzes, mock examinations, and recent attempts.
- [x] Display quiz course, question count, difficulty, estimated time, and Start Quiz action.
- [x] Build a quiz-taking view with question number, progress, question text, multiple-choice answers, Previous, Next, and Submit controls.
- [x] Build a Study Planner with weekly timetable, today's tasks, upcoming examinations, study goals, and progress tracking.

### Phase Eight Output: Assessment and Planning Blueprint

#### Past Questions Archive

- Page heading: `Practise with real examination questions` with a short explanation of how past papers support preparation.
- Provide filters for level, semester, course, year, and examination type, with `All` options and a clear reset action.
- Each paper record includes a stable identifier, course, year, examination type, question count, and a `View Questions` action.
- Add search by course code, course title, or examination year.
- Display active filters and result count, and show a useful no-results state when the combination is too narrow.
- Keep the list easy to scan using consistent metadata rows rather than overly decorative cards.

#### Practice Hub

- Organize practice into Practice by Course, Quick Quizzes, Mock Examinations, and Recently Attempted.
- Each quiz record includes a stable identifier, course, title, question count, difficulty, estimated time, attempt status, and a `Start Quiz` action.
- Use pharmacy-specific examples such as Pharmacology dose calculations, Pharmaceutical Chemistry reactions, and Pharmaceutics dosage forms.
- Show completed attempts with score and date while labelling them as sample frontend data until persistence exists.
- Give each quiz card one clear primary action and keep supporting metadata concise.

#### Quiz Session

- Show the current question number, total questions, progress indicator, and course or quiz title.
- Present one question at a time with clearly labelled multiple-choice answers and a selected state that is not conveyed by color alone.
- Provide Previous, Next, and Submit controls with sensible disabled states at the beginning or end of the session.
- Preserve selected answers while moving between questions in the frontend state.
- Confirm before submission where appropriate, then show a results state with score, correct answers, and a next action such as Review Answers or Try Another Quiz.
- Include loading, unavailable quiz, interrupted session, and empty answer states without requiring a backend.

#### Study Planner

- Page heading: `Plan your study week` with a compact summary of goals and upcoming assessments.
- Show a weekly timetable with course, topic, time, and completion status.
- Show Today's Tasks with priority, estimated duration, and completion control.
- Show Upcoming Examinations with course, date, preparation status, and a link to relevant practice.
- Show Study Goals with target hours or topics, current progress, and a small progress indicator.
- Use sample data in the first version, but give tasks, goals, and exams stable identifiers suitable for future persistence.
- On mobile, stack timetable entries as a chronological agenda rather than forcing a wide table.

#### Interaction and Data Rules

- Search, filters, quiz navigation, answer selection, task completion, and tabs work locally with JavaScript sample data.
- Separate question, quiz, paper, task, goal, and examination data from their UI components.
- Keep assessment and planner actions keyboard accessible, with visible focus and descriptive labels.
- Use consistent empty, error, loading, disabled, and completion states across the archive, quiz session, and planner.

## 9. Dashboard and Discovery

- [x] Build a student dashboard with a personalized greeting and sample learning data.
- [x] Add statistics for enrolled courses, study hours, quiz performance, and upcoming examinations.
- [x] Add Continue Studying, Recent Activity, Upcoming Tasks, Recommended Materials, and Study Progress sections.
- [x] Build Explore with popular resources, trending courses, most attempted quizzes, and recently added materials.

### Phase Nine Output: Dashboard and Discovery Blueprint

#### Student Dashboard

- Start with a personalized, time-aware greeting such as `Good morning, Victor` and a concise prompt to continue studying.
- Show four summary metrics: Courses Enrolled, Study Hours, Quiz Performance, and Upcoming Examinations.
- Use a clear visual treatment for each metric with a label, value, supporting context, and optional trend or status.
- Add a Continue Studying section with the current course, topic, progress, and one `Continue` action.
- Add Recent Activity with recently opened resources, completed topics, and quiz attempts.
- Add Upcoming Tasks with due time, course or topic, priority, and a completion state.
- Add Recommended Materials with course relation, resource type, and an `Open Resource` action.
- Add Study Progress with course-level progress bars and text alternatives such as `6 of 10 topics completed`.
- Keep the dashboard focused on the next few useful actions rather than displaying every possible data point.

#### Explore Page

- Page heading: `Explore what is useful right now` with a short discovery-oriented introduction.
- Add distinct sections for Popular Resources, Trending Courses, Most Attempted Quizzes, and Recently Added Materials.
- Reuse course, resource, and quiz card components from earlier phases so discovery feels connected to the rest of the platform.
- Include metadata such as course, level, topic, question count, access count, or date added where it helps comparison.
- Give each item a clear action that leads to a course, resource, quiz, or relevant grouped page.
- Use a balanced card-based layout with featured content first and enough variation to avoid a wall of identical cards.

#### Sample Data and States

- Keep dashboard and Explore data in separate sample collections for courses, resources, activity, tasks, progress, and quizzes.
- Label sample progress and activity as frontend data until accounts and persistence are available.
- Provide loading, empty, and error states for each dashboard region without causing layout shifts.
- For a new student with no activity, replace Recent Activity with a useful first action such as Browse Courses.
- For an empty Explore category, provide a concise explanation and link to the broader Resources, Courses, or Practice page.

#### Responsive and Accessibility Rules

- Arrange dashboard metrics in a four-column desktop grid, then two columns on tablets and one column on narrow screens.
- Stack dashboard sections in a priority order that keeps Continue Studying and Upcoming Tasks near the top on mobile.
- Ensure progress is communicated with text as well as visual indicators.
- Use semantic headings, labelled regions, descriptive actions, visible focus states, and keyboard-accessible cards and controls.
- Keep the page visually organized and avoid nested cards or excessive dashboard decoration.

## 10. AI and Community

- [x] Build an AI Study Assistant interface with New Chat, conversation history, welcome state, suggested prompts, messages, and text input.
- [x] Include prompts for simplifying topics, creating practice questions, summarizing notes, and examination preparation.
- [x] Keep the assistant visually original and ready for a future AI service integration.
- [x] Build a Student Community interface with discussion feed, Ask a Question action, popular discussions, study groups, and recent activity.
- [x] Use realistic sample content and clearly support future backend integration.

### Phase Ten Output: AI and Community Blueprint

#### AI Study Assistant

- Page heading: `Study with a little more clarity` with a short explanation that the assistant is a frontend prototype.
- Use a two-region layout on desktop: a conversation sidebar and a main chat workspace.
- Sidebar contents: `New Chat`, previous conversations, and chat history with readable titles and dates or recency labels.
- Main workspace contents: welcome state, suggested prompts, chat messages, and a labelled text input area with send action.
- Include the guide's suggested prompts: Explain this topic simply, Create practice questions, Summarize my notes, and Help me prepare for an examination.
- Keep the assistant visually original, calm, and aligned with the Pharmacy Hub design system rather than imitating a branded chat product.
- Show sample messages tied to pharmacy subjects, such as autonomic pharmacology or tablet formulation, and clearly label generated content as sample until an AI service is connected.

#### Assistant Interaction Contract

- `New Chat` clears the visible conversation and returns to the welcome state in the frontend prototype.
- Selecting a previous conversation loads its sample message history.
- Selecting a suggested prompt places it into the composer or creates a clearly marked sample response.
- The composer supports keyboard submission, a disabled state for empty input, and a visible sending state.
- Preserve conversation and message records separately from the chat components for a future AI API.
- Provide unavailable-service, empty-history, loading-response, and error states with a retry or useful next action.
- On mobile, move conversation history into a labelled drawer or collapsible region without hiding the main composer.

#### Student Community

- Page heading: `Learn together` with a short description of the future community space.
- Add a discussion feed with realistic pharmacy student questions and replies.
- Provide a prominent `Ask a Question` action that opens a frontend-only form or modal with title, course or topic, and question fields.
- Add Popular Discussions with reply count, topic, and recent activity metadata.
- Add Study Groups with subject, member count, and a `View Group` or `Join` placeholder action.
- Add Recent Activity with discussion updates, group activity, and useful resource references.
- Keep moderation, authentication, posting, and membership clearly represented as future backend behavior.

#### Community Data and Accessibility Rules

- Use stable identifiers for conversations, messages, discussions, groups, members, and questions.
- Keep sample content pharmacy-specific and separate from presentation components.
- Use semantic landmarks, labelled inputs, descriptive actions, visible focus states, and keyboard-accessible dialogs or drawers.
- Ensure chat messages, discussion updates, and status changes are understandable without color or animation alone.
- Provide loading, empty, unavailable, and error states for both the assistant and community views.

## 11. News, Opportunities, and Career

- [x] Build a News and Opportunities page for pharmacy news, scholarships, internships, competitions, conferences, and career opportunities.
- [x] Use categories and visual emphasis so important opportunities are easy to notice.
- [x] Build a Career and Development page covering career paths, CV guidance, skills, certifications, internships, and professional development.
- [x] Keep career content practical, useful, and encouraging without becoming overly promotional.

### Phase Eleven Output: News, Opportunities, and Career Blueprint

#### News and Opportunities

- Page heading: `Stay informed and find your next opportunity` with a short explanation for pharmacy students.
- Organize content into Pharmacy News, Scholarships, Internships, Competitions, Conferences, and Career Opportunities.
- Provide category filters, search by title or organization, and sorting by newest, closing soon, or featured.
- Give each item a stable identifier, category, title, short summary, organization, location or delivery format, deadline where applicable, and source or destination link.
- Make deadlines and high-value opportunities easy to notice using labels, dates, and restrained accent styling rather than color alone.
- Include a clear `View Opportunity` or `Read Update` action and distinguish external links from internal pages.
- Show empty and expired-opportunity states with a link to another relevant category or the full listing.

#### Career and Development

- Page heading: `Build your pharmacy career` with practical guidance for the next stage of study and professional preparation.
- Cover Pharmacy Career Paths, CV Guidance, Skills to Learn, Certifications, Internship Guidance, and Professional Development.
- Explain career paths through concise role summaries, typical skills, useful subjects, and suggested next resources.
- Provide actionable CV guidance with structure, pharmacy-relevant examples, and a checklist for review.
- Present skills and certifications with level, estimated effort, relevance, and a link to supporting resources where available.
- Connect internship guidance to preparation steps, application timing, and related opportunities from the News page.
- Keep the tone practical and encouraging, avoiding unsupported promises, urgency, or overly promotional copy.

#### Content and Data Rules

- Separate news, opportunity, career-path, skill, certification, and guidance records from their UI components.
- Use frontend sample data initially and mark external destinations or unavailable details honestly.
- Keep dates, deadlines, eligibility, and source attribution visible so students can judge relevance.
- Reuse shared resource, badge, filter, card, and link components from earlier phases.
- Support loading, empty, error, expired, and unavailable-source states without requiring a backend.

#### Responsive and Accessibility Rules

- Use a responsive category control that wraps or becomes a labelled select on small screens.
- Keep deadline and eligibility information readable on mobile without truncation.
- Use semantic headings, descriptive link text, visible focus states, and accessible status labels.
- Ensure featured or urgent content is understandable through text and structure, not color or animation alone.

## 12. Informational and Authentication Pages

- [x] Build an About page covering the story, problem, mission, vision, and future goals.
- [x] Build a Contact page with contact form, email placeholder, FAQs, and social links.
- [x] Build professional Login, Sign Up, and Forgot Password interfaces.
- [x] Represent authentication behavior with appropriate frontend validation and placeholder states until a backend exists.

### Phase Twelve Output: Informational and Authentication Blueprint

#### About Page

- Page heading: `Built for the way pharmacy students learn` with a concise statement of purpose.
- Tell the platform story through the problem it addresses: scattered resources, difficult examination preparation, and limited study structure.
- Present the Mission, Vision, and Future Goals as distinct sections with practical, pharmacy-specific language.
- Explain that the platform is intended to grow into a major pharmacy education technology platform without making unsupported claims.
- Include clear routes to Explore Courses and Contact so the page connects back to the product journey.
- Use structured content, modest visual emphasis, and the shared design system rather than a marketing-heavy layout.

#### Contact Page

- Page heading: `How can we help?` with a simple explanation of the contact options.
- Provide a labelled form with name, email, subject, message, and submit controls.
- Include a visible placeholder contact email and social media links, clearly marked as frontend placeholders where they are not connected.
- Add a concise FAQ section covering account access, resource availability, course suggestions, and future feature requests.
- Show client-side required-field, email-format, submitting, success, and error states.
- Keep entered content available after validation errors and provide a clear next action after submission.

#### Authentication Pages

- Login route: email, password, remember-me option, Forgot Password link, Sign Up link, and submit action.
- Sign Up route: name, email, password, password confirmation, terms acknowledgement, and create-account action.
- Forgot Password route: email field, request-reset action, return-to-login link, and confirmation state that does not reveal account existence.
- Keep the page layouts focused, calm, and consistent with the Pharmacy Hub identity.
- Provide password visibility control with an accessible label and preserve keyboard operation throughout the form.
- Include client-side validation for required fields, email format, password rules, confirmation mismatch, and terms acknowledgement.
- Mark successful login, registration, and reset states as frontend prototypes until authentication services are connected.

#### Data, Privacy, and State Rules

- Do not imply that sample forms send messages, create accounts, or reset passwords until a backend service exists.
- Keep authentication UI state separate from future session, user, and account-service data.
- Never display entered passwords in errors, previews, or sample data.
- Use clear, concise error messages that help the student correct the field without exposing sensitive account information.
- Provide loading, empty, validation-error, service-unavailable, and success states without layout shifts.

#### Responsive and Accessibility Rules

- Use a single-column form layout on mobile and a restrained two-column presentation only where it improves comprehension on wide screens.
- Keep labels visible, inputs large enough for touch, and error text associated with the relevant field.
- Use semantic headings, landmarks, autocomplete attributes, visible focus states, and descriptive link text.
- Ensure FAQ disclosure controls, password visibility controls, and form submission work with keyboard and screen readers.

## 13. Responsive and Quality Requirements

- [x] Test every page on mobile, tablet, laptop, and desktop layouts.
- [x] Make navigation, grids, filters, sidebars, dashboards, forms, and quiz controls adapt cleanly to small screens.
- [x] Prevent text overflow, overlapping content, unstable dimensions, and inaccessible controls.
- [x] Confirm consistent visual language across all routes.
- [x] Validate all links, buttons, filters, forms, menus, and sample interactions.
- [x] Check that the project builds cleanly and document how to run it.

### Phase Thirteen Output: Responsive and Quality Blueprint

#### Device Validation Matrix

- Mobile: verify the primary menu, single-column content, stacked cards, touch targets, forms, quiz controls, drawers, and chronological planner agenda.
- Tablet: verify two-column grids, wrapped filters, sidebar alternatives, dashboard metrics, and readable footer groups.
- Laptop: verify the intended two- and three-column layouts, course workspace sidebar, chat split view, and quiz composition.
- Desktop: verify max-width containers, whitespace, content hierarchy, navigation spacing, and no stretched or sparse regions.

#### Responsive Quality Checks

- Test all routes at narrow and wide widths, including intermediate widths where navigation or grids change state.
- Confirm there is no horizontal scrolling, clipped text, overlapping controls, layout shift, or content hidden behind fixed elements.
- Confirm headings, buttons, badges, cards, form errors, table alternatives, and progress labels remain readable when text is enlarged.
- Ensure sidebars, dropdowns, filters, modals, drawers, and menus have a usable mobile alternative.
- Confirm images and media use stable dimensions and meaningful alternative text where they communicate information.

#### Functional Validation Checklist

- Verify every internal link reaches the intended route and every external link is identified correctly.
- Verify header dropdowns, mobile navigation, profile menu, tabs, filters, search, forms, quiz navigation, answer selection, planner actions, and modal controls.
- Verify loading, empty, error, unavailable, disabled, success, and completion states for each relevant feature.
- Confirm frontend sample interactions do not imply persistent storage, real authentication, live AI responses, or connected community actions.
- Verify the core flow: Home -> Courses -> Course details -> Materials -> Practice -> Dashboard or Planner.

#### Accessibility Review

- Check semantic landmarks, heading order, link purpose, form labels, autocomplete attributes, error association, and status announcements.
- Check keyboard access for navigation, dropdowns, filters, dialogs, tabs, quiz controls, chat composer, and planner controls.
- Check visible focus indicators, contrast, text resizing, reduced motion, and non-color status communication.
- Check that screen-reader users can understand progress, selected answers, current routes, expanded menus, and dynamic sample states.

#### Code and Build Review

- Keep HTML semantic, CSS token-based, JavaScript modular, Bootstrap usage consistent, and class names meaningful.
- Keep sample data separate from UI rendering and avoid unnecessary architecture or dependencies.
- Remove unfinished placeholder copy, console errors, broken asset references, and dead navigation links.
- Add a short README or project note with prerequisites, install steps, development command, build command, and preview command.
- Run the project's formatter, linter, tests, and production build where those tools are available.

## Definition of Done

- [ ] The complete frontend page hierarchy is reachable through coherent navigation.
- [ ] Shared components and design tokens are used consistently.
- [ ] Pharmacy-specific sample content appears throughout the experience.
- [ ] Frontend placeholders communicate future functionality without requiring a backend.
- [ ] Core student workflows are clear from discovery through study and practice.
- [ ] The interface is responsive, accessible, visually professional, and ready for backend integration.